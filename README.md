# 🎵 Mornye Extensions — مرآة الإضافات

مستودع مستقل فيه **16 إضافة** لتطبيق **Mornye** — تطبيق الموسيقى على أندرويد وسطح المكتب (كان اسمه سابقاً SpotiFLAC Mobile).
يحتوي المستودع على **14 إضافة رسمية (`.sflx`)** مطابقة بالـ **SHA-256** للريبو الرسمي [`mornyeapp/Mornye-Extension`](https://github.com/mornyeapp/Mornye-Extension) (تحديث `2026-12-22`)، بالإضافة إلى **إضافتين مخصّصتين (`.spotiflac-ext`)**.

> **ملاحظة:** التطبيق فيه **Store رسمي** يقرأ نفس الإضافات مباشرةً.
> إذا كنت تبحث فقط عن الإضافات الرسمية، يمكنك إضافة الريبو الرسمي أدناه. هذا الريبو نسخة مستقلة مضاف إليها إضافتانا المخصّصتان وأيقونات الإضافات (`icons/`) ليعمل بشكل ذاتي بالكامل.

---

## 🚀 التثبيت على الجوال

### الطريقة الأولى — من الريبو الرسمي

1. افتح تطبيق **Mornye**
2. تبويب **Repo** (في الأسفل، أيقونة 4 مربعات)
3. اضغط **Add Repository**
4. الصق الرابط:
   ```
   https://github.com/mornyeapp/Mornye-Extension
   ```
5. اضغط **Add Repository** → ستظهر **14 إضافة رسمية**
6. اضغط **Install** على الإضافة المطلوبة
7. انتقل إلى **Settings → Extensions** → فعّل المفتاح (Toggle) بجانب الإضافة

### الطريقة الثانية — من هذا الريبو (14 رسمية + 2 مخصّصة)

1. نفس الخطوات أعلاه، ولكن الصق:
   ```
   https://github.com/Akramx15/mornye-extensions
   ```

---

## 📦 الإضافات المتاحة (16 إضافة)

### الإضافات الرسمية المتزامنة (14 × `.sflx` — `updated_at: 2026-12-22`)

| الإضافة | الإصدار | النوع | أقل إصدار للتطبيق | الملف | SHA-256 |
|---|---|---|---:|---|---|
| **Spotify Web** | `1.10.9` | integration | `4.3.0` | `spotify-web.sflx` | `ba3ee09a3cb8cf5093c25195d4dc87f08f3f532fc8e9ea64aa5fa2e8ea51b1cb` |
| **Amazon Music** | `2.3.26` | download | `5.6.0` | `amzn.sflx` | `0ca5cfe13b2cd36f92c2dba9b8ddb99c13c2fd5c34c227ed4beaed69389765c3` |
| **Apple Music** | `1.5.11` | download | `5.6.0` | `apple-music.sflx` | `0b67b4b81eebb2446575ba59e207683fa5fe05754ce12ed133af61de40adf8c0` |
| **SoundCloud** | `1.0.16` | download | `4.9.1` | `soundcloud.sflx` | `b4e1b3743732d397eb75783ff9cc5db0da7b90c6e6d5dcd9ee475272a16c8cb2` |
| **YouTube Music** | `2.4.10` | download | `4.5.1` | `ytmusic-spotiflac.sflx` | `ca696d6be93ce7b3f245bc3458ae7914bd1a5b62f5faf50ff8529728e43d5094` |
| **Deezer** | `1.3.15` | download | `5.6.0` | `deezer.sflx` | `f0d41d0ce182f60053b22a1ff919133455c79d73d800a469790a7f67e9ab6c2a` |
| **Qobuz** | `1.2.33` | download | `5.6.0` | `qobuz-web.sflx` | `c2ffd236d1789f8f053fbf1a0a3cc6f8dc517ed223b2ec1be37ccffc7d44da0d` |
| **Tidal** | `1.2.25` | download | `5.6.0` | `tidal-web.sflx` | `0a9159566186a76c13e0bdc6a53bb1ba990ff3b366e40b2f48ed8295d840a414` |
| **Bugs Music** | `2.0.7` | integration | `3.0.1` | `bugs-music.sflx` | `f2303820ad05c32d58890b3de0e8516d3a49867945473173a27beca1ce150c87` |
| **Melon Music** | `2.0.7` | integration | `3.0.1` | `melon-music.sflx` | `7d42fc931a4b5c7494b54db799809a16f35812bd44097ebccc89fa1685fa63be` |
| **Genie Music** | `2.0.7` | integration | `3.0.1` | `genie-music.sflx` | `f04692d3233d3555838ba86fd202c8250f4ed7c6e68dd2c78b6549a7a258f8d0` |
| **JioSaavn** | `1.0.10` | download | `4.9.5` | `jiosaavn.sflx` | `e35852c5ced6b0ea651eea0867c5dac46c79482c4ae4602185186621b4044887` |
| **Beatport** 🆕 | `1.0.4` | download | `5.6.0` | `beatport.sflx` | `dcf290d1679ae2c2000f8f987306965bc404c8e5d088c5f63389b944b26c4712` |
| **Jellyfin** 🆕 | `1.1.1` | download | `5.3.0` | `jellyfin.sflx` | `9e039387b730a6a613753525bf025dd824713a04d08a48ea35b7fbc6438927b6` |

> **أبرز التغييرات في تحديث `2026-12-22` / `2026-12-24`:**
> - إعادة تسمية حزمة Amazon Music من `amazon.sflx` إلى `amzn.sflx`.
> - إضافة إضافتين رسميتين جديدتين: **Beatport** (`1.0.4`) و **Jellyfin** (`1.1.1`).
> - تحديث 6 مزوّدين لدعم التحقق المشترك (signed-session / PoW) وخيار تفضيل النسخة Explicit/Clean، مع رفع `min_app_version` إلى `5.6.0` (`amazon`, `apple-music`, `deezer`, `qobuz-web`, `tidal-web`, `beatport`).
> - ترقية **Apple Music** من `integration` إلى `download` (Lossless / Dolby / AAC).
> - تضمين مجلد `icons/` وربط `icon_url` بهذا المستودع.
> - ملاحظة: حزمة `utilities.sflx` الموجودة في الريبو الرسمي تخص `Mornye-Python` فقط (`registry-python.json`) وليست ضمن فهرس تطبيق الجوال/سطح المكتب (`registry.json`).

### الإضافات المخصّصة (2 × `.spotiflac-ext`)

| الإضافة | الإصدار | النوع | أقل إصدار للتطبيق | الملف | SHA-256 |
|---|---|---|---:|---|---|
| **Catalog Search (Deezer + iTunes)** ⭐ | `1.0.1` | metadata | `5.0.0` | `catalog-search.spotiflac-ext` | `d7bde96079febe7bfc756038a4767726de66293c926403a627aad8ec8b58b305` |
| **Lyrics Pro (LRCLIB)** ⭐ | `1.0.1` | lyrics | `5.0.0` | `lyrics-pro.spotiflac-ext` | `8b9e91ef0c33867af526ea8c9c35381a0a33677b5dfe106c9bb90bed570eee44` |

إضافتان مكتوبتان من الصفر حسب [دليل التطوير الرسمي](https://mornye.com/docs)، ومصدرهما الكامل داخل مجلد `sources/`:

| الإضافة | الوظيفة | API |
|---|---|---|
| **Lyrics Pro** | مزوّد كلمات: يجرّب `/api/get` أولاً ثم `/api/search` مع ترشيح بالاسم والمدة، ويكتشف المقاطع الآلية (instrumental) | `lrclib.net` |
| **Catalog Search** | مزوّد بيانات: يبحث في Deezer + iTunes معاً، يرجع **ISRC حقيقي** وتاريخ الإصدار ورقم القرص وأغلفة بدقة 3000px، ويدعم `enrichTrack` | `api.deezer.com`, `itunes.apple.com` |

#### توافق `1.0.1` مع `Mornye v5.6.0` (formerly SpotiFLAC-Mobile)

تم التحقق وإصلاح الملاحظات مباشرةً مقابل شيفرة `mornyeapp/Mornye@v5.6.0` (`rust_backend/crates/extensions/src/` و`core/src/lyrics/`):
- **صيغة الحزمة والـ manifest:** صيغة `.spotiflac-ext` مدعومة (`package.rs`)، والأنواع `metadata_provider` و`lyrics_provider` ودوال `registerExtension` و`http.get` (`r.ok`, `r.body`) مطابقة للعقد الحالي.
- **`catalog-search 1.0.1`:**
  - `getArtist()` يعيد الآن `image_url` و`imageUrl` بدلاً من `images` ليطابق `provider.js` (تظهر صورة الفنان).
  - `deezerTrack()` يقرأ `d.album.nb_tracks` بدلاً من `d.nb_tracks` غير الموجود على `/2.0/track/{id}`.
- **`lyrics-pro 1.0.1`:**
  - `buildLines()` يعيد الآن `syncType: "LINE_SYNCED"` مع صف واحد لكل سطر، ويُبقي وسوم `<mm:ss.xx>` المضمّنة داخل `words` عند تفعيل `prefer_word_sync` (مطابقاً لـ `core/src/lyrics.rs` و`lrc.rs`، ومدة السطر الأخير `+5000ms`).
  - `stampMs()` يحسب الكسور العشرية بدقة لجميع الأطوال (`.5` → `500ms`، `.05` → `50ms`، `.250` → `250ms`، واقتصاص آمن لما يزيد عن 3 خانات).

---

## ⚙️ بعد التثبيت

الإضافة **يجب تفعيلها** يدوياً بعد التثبيت:

```
Settings → Extensions → Installed Extensions → [اسم الإضافة] → Toggle ON
```

ثم ضبط ترتيب الأولوية:

```
Settings → Extensions → Download Priority
Settings → Extensions → Metadata Priority
```

---

## ⚠️ ملاحظات مهمة

- **حساب الخدمة مطلوب:** إضافات التنزيل (Tidal / Qobuz / Deezer / Apple Music / Amazon / Beatport) تتطلب حساباً/جلسة صالحة؛ كما تتطلب 6 إضافات تحديث التطبيق إلى **`Mornye v5.6.0`** أو أحدث.
- **VPN:** بعض الخدمات محجوبة أو مقيّدة جغرافياً.
- **جودة الصوت:** تختلف حسب الإضافة والاشتراك.

---

## 🔐 السلامة والتحقق (Verification)

تم التحقق برمجياً من SHA-256 لكل الملفات الـ 16 مقابل `registry.json` (والـ 14 الرسمية مطابقة حرفياً لـ `mornyeapp/Mornye-Extension`):

```bash
curl -sL https://raw.githubusercontent.com/Akramx15/mornye-extensions/main/extensions/amzn.sflx -o amzn.sflx
sha256sum amzn.sflx
# يجب أن يطابق: 0ca5cfe13b2cd36f92c2dba9b8ddb99c13c2fd5c34c227ed4beaed69389765c3
```

---

## 📁 محتويات الريبو

```
mornye-extensions/
├── registry.json                  # فهرس الإضافات (14 رسمية + 2 مخصّصة)
├── extensions/
│   ├── amzn.sflx                  # (أعيدت تسميتها من amazon.sflx)
│   ├── apple-music.sflx
│   ├── beatport.sflx              # جديد
│   ├── jellyfin.sflx              # جديد
│   ├── ...                        # (14 ملف .sflx رسمي)
│   ├── catalog-search.spotiflac-ext
│   └── lyrics-pro.spotiflac-ext
├── icons/                         # أيقونات الإضافات الرسمية (6 ملفات)
├── sources/                       # مصدر الإضافتين المخصّصتين
├── NOTICE.md
└── README.md
```

---

## 🙏 الإسناد / Attribution

- الحزم الرسمية والفهرس منسوخة (mirror) من [`mornyeapp/Mornye-Extension`](https://github.com/mornyeapp/Mornye-Extension) (رخصة Apache-2.0) — تاريخياً `zarzet/SpotiFLAC-Extension`.
- التطبيق: [`mornyeapp/Mornye`](https://github.com/mornyeapp/Mornye) — MIT.
- كل الحقوق محفوظة لأصحابها. هذا الريبو للاستخدام العائلي والشخصي فقط.

---

<div align="center">

**Made with ❤️ لأخوي**

</div>
