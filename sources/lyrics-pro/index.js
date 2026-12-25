// ============================================================================
//  Lyrics Pro (LRCLIB) - lyrics_provider extension for Mornye
//  Docs: https://mornye.com/docs  (Lyrics Provider / fetchLyrics schema)
// ============================================================================

var settings = {};
var PROVIDER = "Lyrics Pro";

function initialize(config) {
  settings = config || {};
  log.info("Lyrics Pro initialized: " + JSON.stringify(settings));
  return true;
}

function cleanup() {
  log.info("Lyrics Pro cleanup");
}

function enc(s) {
  return encodeURIComponent(s || "");
}

function pickSetting(key, fallback) {
  if (settings && settings[key] !== undefined && settings[key] !== null) {
    return settings[key];
  }
  return fallback;
}

function stampMs(m) {
  var mins = parseInt(m[1], 10);
  var secs = parseInt(m[2], 10);
  var frac = m[3] ? m[3] : "0";
  var ms = 0;
  if (frac.length === 1) ms = parseInt(frac, 10) * 100;
  else if (frac.length === 2) ms = parseInt(frac, 10) * 10;
  else ms = parseInt(frac.substring(0, 3), 10);
  return mins * 60000 + secs * 1000 + ms;
}

// ---------------------------------------------------------------------------
//  LRCLIB LRC parsing
//  "[mm:ss.xx] text"  -> line synced
//  "[mm:ss.xx] <mm:ss.xx> word <mm:ss.xx> word" -> enhanced LRC (LINE_SYNCED)
// ---------------------------------------------------------------------------
function parseLrc(lrc) {
  var out = [];
  var raw = String(lrc || "").split("\n");
  for (var i = 0; i < raw.length; i++) {
    var line = raw[i];
    var m = /^\s*\[(\d+):(\d+)(?:[.:](\d+))?\]/.exec(line);
    if (!m) continue;
    var start = stampMs(m);
    var text = line.substring(m[0].length).trim();
    if (!text) continue;
    out.push({ start: start, text: text });
  }
  return out;
}

// Mornye v5.6.0 expects syncType="LINE_SYNCED" with one row per line and
// inline <mm:ss.xx> tags preserved inside `words` for word-level timing.
function buildLines(entry) {
  var lrc = entry && entry.syncedLyrics ? entry.syncedLyrics : "";
  if (!lrc) return null;
  var parsed = parseLrc(lrc);
  if (!parsed.length) return null;

  var wantWord = pickSetting("prefer_word_sync", true);
  var lines = [];

  for (var i = 0; i < parsed.length; i++) {
    var cur = parsed[i];
    var next = i + 1 < parsed.length ? parsed[i + 1].start : null;
    var end = next !== null ? next : cur.start + 5000;
    var words = wantWord ? cur.text : cur.text.replace(/<[^>]*>/g, "").trim();
    if (!words) continue;
    lines.push({ startTimeMs: cur.start, words: words, endTimeMs: end });
  }
  if (!lines.length) return null;
  return { lines: lines, syncType: "LINE_SYNCED" };
}

function toResult(entry) {
  if (!entry) return null;

  var instrument = !!entry.instrumental;
  var plain = entry.plainLyrics ? String(entry.plainLyrics) : "";

  if (instrument) {
    if (!pickSetting("mark_instrumental", true)) return null;
    return { lines: [], syncType: "LINE_SYNCED", instrumental: true, plainLyrics: "", provider: PROVIDER };
  }

  var synced = buildLines(entry);
  if (synced) {
    synced.instrumental = false;
    synced.plainLyrics = plain;
    synced.provider = PROVIDER;
    return synced;
  }
  if (!plain) return null;
  return { lines: [], syncType: "UNSYNCED", instrumental: false, plainLyrics: plain, provider: PROVIDER };
}

function titleScore(cand, trackName, artistName) {
  var score = 0;
  var ct = String(cand.trackName || cand.name || "").toLowerCase();
  var wt = String(trackName || "").toLowerCase();
  var ca = String(cand.artistName || "").toLowerCase();
  var wa = String(artistName || "").toLowerCase();
  if (wt && ct === wt) score += 100;
  else if (wt && ct.indexOf(wt) !== -1) score += 60;
  if (wa && ca === wa) score += 60;
  else if (wa && ca.indexOf(wa) !== -1) score += 30;
  if (cand.syncedLyrics) score += 25;
  if (cand.hasWordSync) score += 10;
  return score;
}

// ---------------------------------------------------------------------------
//  Main entry point - documented fetchLyrics(trackName, artistName, albumName, durationSec)
// ---------------------------------------------------------------------------
function fetchLyrics(trackName, artistName, albumName, durationSec) {
  if (!trackName) return null;
  var tol = parseInt(pickSetting("duration_tolerance", 12), 10);
  if (isNaN(tol) || tol < 0) tol = 12;

  // 1) exact lookup
  var exact = "https://lrclib.net/api/get?track_name=" + enc(trackName) +
              "&artist_name=" + enc(artistName || "");
  if (albumName) exact += "&album_name=" + enc(albumName);
  if (durationSec) exact += "&duration=" + Math.round(durationSec);
  try {
    var r = http.get(exact, {});
    if (r && r.ok && r.body) {
      var res = toResult(JSON.parse(r.body));
      if (res) return res;
    }
  } catch (e) {
    log.error("lyrics-pro exact lookup failed: " + e);
  }

  // 2) search fallback, scored + duration filtered
  try {
    var surl = "https://lrclib.net/api/search?track_name=" + enc(trackName) +
               "&artist_name=" + enc(artistName || "");
    var s = http.get(surl, {});
    if (!s || !s.ok || !s.body) return null;
    var list = JSON.parse(s.body);
    if (!list || !list.length) return null;

    var best = null;
    var bestScore = -1;
    for (var i = 0; i < list.length; i++) {
      var c = list[i];
      if (durationSec && c.duration) {
        var diff = Math.abs(c.duration - durationSec);
        if (diff > tol) continue;
      }
      var sc = titleScore(c, trackName, artistName);
      if (sc > bestScore) { bestScore = sc; best = c; }
    }
    if (!best) return null;
    return toResult(best);
  } catch (e2) {
    log.error("lyrics-pro search failed: " + e2);
    return null;
  }
}

registerExtension({
  initialize: initialize,
  cleanup: cleanup,
  fetchLyrics: fetchLyrics
});
