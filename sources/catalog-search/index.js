// ============================================================================
//  Catalog Search (Deezer + iTunes) - metadata_provider extension for Mornye
//  Docs: https://mornye.com/docs  (Metadata Provider / Track & Album schemas)
// ============================================================================

var settings = {};

function initialize(config) {
  settings = config || {};
  log.info("Catalog Search initialized: " + JSON.stringify(settings));
  return true;
}

function cleanup() {
  log.info("Catalog Search cleanup");
}

function enc(s) { return encodeURIComponent(s || ""); }
function pickSetting(key, fallback) {
  if (settings && settings[key] !== undefined && settings[key] !== null) return settings[key];
  return fallback;
}
function getJson(url) {
  try {
    var r = http.get(url, {});
    if (!r || !r.ok || !r.body) return null;
    return JSON.parse(r.body);
  } catch (e) {
    log.error("catalog-search request failed: " + e);
    return null;
  }
}

// ---------------------------------------------------------------- Deezer ----
function deezerTrackToItem(t) {
  if (!t) return null;
  var album = t.album || {};
  return {
    id: "deezer:" + t.id,
    name: t.title || "",
    artists: (t.artist && t.artist.name) || "",
    album_name: album.title || "",
    album_artist: (album.artist && album.artist.name) || "",
    isrc: t.isrc || "",
    duration_ms: (t.duration || 0) * 1000,
    track_number: t.track_position || 0,
    disc_number: t.disk_number || 1,
    release_date: album.release_date || "",
    images: album.cover_xl || album.cover_big || album.cover_medium || "",
    provider_id: "catalog-search"
  };
}

function deezerSearch(query, limit) {
  var url = "https://api.deezer.com/2.0/search/track?q=" + enc(query) + "&limit=" + limit;
  var d = getJson(url);
  if (!d || !d.data) return [];
  var out = [];
  for (var i = 0; i < d.data.length; i++) {
    var it = deezerTrackToItem(d.data[i]);
    if (it) out.push(it);
  }
  return out;
}

function deezerTrack(id) {
  var d = getJson("https://api.deezer.com/2.0/track/" + enc(id));
  if (!d) return null;
  var it = deezerTrackToItem(d);
  if (it && d.album && d.album.nb_tracks) it.total_tracks = d.album.nb_tracks;
  return it;
}

function deezerAlbum(id) {
  var d = getJson("https://api.deezer.com/2.0/album/" + enc(id));
  if (!d) return null;
  var tracks = [];
  var list = d.tracks && d.tracks.data ? d.tracks.data : [];
  for (var i = 0; i < list.length; i++) {
    var t = deezerTrackToItem(list[i]);
    if (t) tracks.push(t);
  }
  return {
    id: "deezer:" + d.id,
    name: d.title || "",
    artists: (d.artist && d.artist.name) || "",
    release_date: d.release_date || "",
    total_tracks: (d.nb_tracks || (d.tracks && d.tracks.total) || tracks.length),
    images: d.cover_xl || d.cover_big || d.cover_medium || "",
    album_type: d.record_type || "album",
    tracks: tracks,
    provider_id: "catalog-search"
  };
}

function deezerArtist(id) {
  var d = getJson("https://api.deezer.com/2.0/artist/" + enc(id));
  if (!d) return null;
  var albums = [];
  var ad = getJson("https://api.deezer.com/2.0/artist/" + enc(id) + "/albums?limit=50");
  if (ad && ad.data) {
    for (var i = 0; i < ad.data.length; i++) {
      var a = ad.data[i];
      albums.push({
        id: "deezer:" + a.id,
        name: a.title || "",
        artists: d.name || "",
        release_date: a.release_date || "",
        total_tracks: a.nb_tracks || 0,
        images: a.cover_xl || a.cover_big || a.cover_medium || "",
        album_type: a.record_type || "album",
        provider_id: "catalog-search"
      });
    }
  }
  var artistImage = d.picture_xl || d.picture_big || "";
  return {
    id: "deezer:" + d.id,
    name: d.name || "",
    image_url: artistImage,
    imageUrl: artistImage,
    albums: albums,
    provider_id: "catalog-search"
  };
}

// ----------------------------------------------------------------- iTunes ---
function itunesArtwork(url) {
  if (!url) return "";
  return String(url).replace(/\/\d+x\d+bb\.(jpg|png)/, "/3000x3000bb.$1");
}

function itunesItem(r) {
  if (!r) return null;
  return {
    id: "itunes:" + r.trackId,
    name: r.trackName || "",
    artists: r.artistName || "",
    album_name: r.collectionName || "",
    album_artist: r.artistName || "",
    isrc: r.isrc || "",
    duration_ms: r.trackTimeMillis || 0,
    track_number: r.trackNumber || 0,
    disc_number: r.discNumber || 1,
    release_date: r.releaseDate ? String(r.releaseDate).substring(0, 10) : "",
    images: itunesArtwork(r.artworkUrl100),
    provider_id: "catalog-search"
  };
}

function itunesSearch(query, limit) {
  var url = "https://itunes.apple.com/search?term=" + enc(query) + "&entity=song&limit=" + limit;
  var d = getJson(url);
  if (!d || !d.results) return [];
  var out = [];
  for (var i = 0; i < d.results.length; i++) {
    var it = itunesItem(d.results[i]);
    if (it) out.push(it);
  }
  return out;
}

function itunesTrack(id) {
  var d = getJson("https://itunes.apple.com/lookup?id=" + enc(id) + "&entity=song");
  if (!d || !d.results || !d.results.length) return null;
  return itunesItem(d.results[0]);
}

function splitId(id) {
  var s = String(id || "");
  var i = s.indexOf(":");
  if (i < 0) return { kind: "deezer", value: s };
  return { kind: s.substring(0, i), value: s.substring(i + 1) };
}

// ------------------------------------------------------------- public API ---
function searchTracks(query, limit) {
  var lim = parseInt(pickSetting("max_results", 25), 10);
  if (isNaN(lim) || lim <= 0) lim = 25;
  if (limit && limit < lim) lim = limit;
  var res = deezerSearch(query, lim);
  if (pickSetting("include_itunes", true)) {
    var it = itunesSearch(query, lim);
    for (var i = 0; i < it.length; i++) res.push(it[i]);
  }
  return res;
}

function getTrack(trackId) {
  var p = splitId(trackId);
  if (p.kind === "itunes") return itunesTrack(p.value);
  return deezerTrack(p.value);
}

function getAlbum(albumId) {
  var p = splitId(albumId);
  if (p.kind === "itunes") {
    var t = itunesTrack(p.value);
    if (!t) return null;
    return {
      id: t.id, name: t.album_name, artists: t.artists, release_date: t.release_date,
      total_tracks: 0, images: t.images, album_type: "album", tracks: [t], provider_id: "catalog-search"
    };
  }
  return deezerAlbum(p.value);
}

function getArtist(artistId) {
  var p = splitId(artistId);
  if (p.kind === "itunes") {
    var d = getJson("https://itunes.apple.com/lookup?id=" + enc(p.value) + "&entity=album&limit=50");
    if (!d || !d.results) return null;
    var albums = [];
    for (var i = 0; i < d.results.length; i++) {
      var a = d.results[i];
      if (a.wrapperType !== "collection") continue;
      albums.push({
        id: "itunes:" + a.collectionId, name: a.collectionName || "", artists: a.artistName || "",
        release_date: a.releaseDate ? String(a.releaseDate).substring(0, 10) : "",
        total_tracks: a.trackCount || 0, images: itunesArtwork(a.artworkUrl100),
        album_type: "album", provider_id: "catalog-search"
      });
    }
    return { id: "itunes:" + p.value, name: (d.results[0] && d.results[0].artistName) || "",
             image_url: "", albums: albums, provider_id: "catalog-search" };
  }
  return deezerArtist(p.value);
}

//  Documented lazy enrichment hook: attach a real ISRC before download.
function enrichTrack(track) {
  if (!track) return track;
  try {
    if (track.isrc && String(track.isrc).length === 12) return track;
    var q = (track.name || "") + " " + (track.artists || "");
    var hits = deezerSearch(q, 5);
    for (var i = 0; i < hits.length; i++) {
      var h = hits[i];
      if (h.isrc && h.name && track.name &&
          h.name.toLowerCase() === String(track.name).toLowerCase()) {
        track.isrc = h.isrc;
        if (!track.release_date) track.release_date = h.release_date;
        if (!track.images) track.images = h.images;
        break;
      }
    }
  } catch (e) {
    log.error("enrichTrack failed: " + e);
  }
  return track;
}

registerExtension({
  initialize: initialize,
  cleanup: cleanup,
  searchTracks: searchTracks,
  getTrack: getTrack,
  getAlbum: getAlbum,
  getArtist: getArtist,
  enrichTrack: enrichTrack
});
