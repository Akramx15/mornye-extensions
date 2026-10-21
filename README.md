# 🎵 Mornye Extensions — مرآة الإضافات

مستودع مستقل فيه **12 إضافة** لتطبيق **Mornye** — تطبيق الموسيقى على أندرويد (كان اسمه قبل كده SpotiFLAC Mobile).
كل الملفات هنا **نسخ مطابقة بالـ SHA-256** من الريبو الرسمي — تم التحقق من كل ملف قبل النشر.

> **ملاحظة:** التطبيق نفسه فيه **Store رسمي** وهو نفس الملفات بالضبط.
> لو أخوك يبي يجرب فقط، يكفي يضيف الريبو الرسمي (أدناه) — بدون ما ينزّل أي شيء من هنا.
> هذا الريبو موجود كنسخة مستقلة تقدر تنسخه أو تعدّله أو ترسله لحد.

---

## 🚀 التثبيت على الجوال (لأخوك)

### الطريقة الأولى — من الريبو الرسمي (الأسهل، موصى بها)

1. افتح تطبيق **Mornye**
2. تبويب **Repo** (في الأسفل، الأيقونة شكلها 4 مربعات)
3. اضغط **Add Repository**
4. الصق الرابط ده:
   ```
   https://github.com/mornyeapp/Mornye-Extension
   ```
5. اضغط **Add Repository** → هيظهر **12 extensions**
6. اضغط **Install** على الإضافة اللي عايزها
7. روح **Settings → Extensions** → فعّل المفتاح (Toggle) جنب الإضافة

### الطريقة الثانية — من الريبو ده (نسخة مستقلة)

1. نفس الخطوات فوق، بس الصق:
   ```
   https://github.com/Akramx15/mornye-extensions
   ```

---

## 📦 الإضافات المتاحة

| الإضافة | الإصدار | النوع | الوصف |
|---|---|---|---|
| **Spotify Web** | 1.10.2 | metadata | بيانات Spotify + الـ home feed + الأغلفة والcredits |
| **Apple Music** | 1.4.14 | metadata + lyrics | بيانات Apple Music + الكلمات (متزامن) |
| **Amazon Music** | 2.3.14 | download | بيانات + تنزيل lossless + Dolby Atmos |
| **Deezer** | 1.3.7 | download | بيانات + تنزيل lossless |
| **Tidal** | 1.2.9 | download | تنزيل lossless / MQA من Tidal |
| **Qobuz** | 1.2.23 | download | تنزيل Hi-Res (24-bit/192kHz) من Qobuz |
| **YouTube Music** | 2.4.3 | download | بيانات + تنزيل من YouTube Music |
| **SoundCloud** | 1.0.11 | download | بيانات + تنزيل من SoundCloud |
| **Bugs Music** | 2.0.2 | metadata | الكتالوج الكوري (Bugs) |
| **Melon Music** | 2.0.2 | metadata | الكتالوج الكوري (Melon) |
| **Genie Music** | 2.0.2 | metadata | الكتالوج الكوري (Genie) |
| **JioSaavn** | 1.0.7 | download | الكتالوج الهندي (JioSaavn) |
| **Lyrics Pro** ⭐ | 1.0.0 | lyrics | **إضافتنا**: كلمات متزامنة من LRCLIB مع دعم word-by-word |
| **Catalog Search** ⭐ | 1.0.0 | metadata | **إضافتنا**: بحث في Deezer + iTunes مع ISRC حقيقي وأغلفة 3000px |

### ⭐ الإضافتين الجديدتين (Lyrics Pro + Catalog Search)

إضافتين كتبناهم من الصفر على أساس [دليل التطوير الرسمي](https://mornye.com/docs)
(`manifest.json` + `index.js` داخل `.spotiflac-ext`)، ومصدرهم كامل في مجلد `sources/`:

| الإضافة | بيعمل إيه | API |
|---|---|---|
| **Lyrics Pro** | مزوّد كلمات: يجرّب `/api/get` أولاً (أدق match) وبعدها `/api/search` مع ترشيح بالاسم والمدة. يحوّل LRC لـ timestamps بالمللي ثانية، ويدعم **word-by-word** لما LRCLIB يوفّره، وبيكتشف الأغاني الآلية (instrumental) | `lrclib.net` |
| **Catalog Search** | مزوّد بيانات: يبحث في Deezer + iTunes معاً، بيرجّع **ISRC حقيقي** + تاريخ الإصدار + رقم الديسك + أغلفة بدقة 3000px، وبيعمل `enrichTrack` يكمّل الـ ISRC قبل التنزيل | `api.deezer.com`, `itunes.apple.com` |

**ترتيبهم:** الإضافات تُستدعى **قبل** المزوّدات المدمجة، فـ Lyrics Pro بياخد الأولوية
للكلمات المتزامنة تلقائياً.

---

## ⚙️ بعد التثبيت (مهم)

الإضافة **لازم تتفعّل** يدوياً بعد ما تتثبت:

```
Settings → Extensions → Installed Extensions → [اسم الإضافة] → Toggle ON
```

وبعدين اظبط ترتيب الأولوية:

```
Settings → Extensions → Download Priority      (ترتيب إضافات التنزيل)
Settings → Extensions → Metadata Priority     (ترتيب إضافات البيانات)
```

لو تركتها **Auto** التطبيق يختار لوحده.

---

## ⚠️ ملاحظات مهمة

- **لازم حساب على الخدمة**: إضافات التنزيل (Tidal / Qobuz / Deezer / Apple Music / Amazon) تتطلب
  حسابك في الخدمة نفسها ومتابعة الاشتراك — بدونها التنزيل يفشل.
- **VPN**: بعض الخدمات محجوبة في بعض الدول. الـ README الرسمي للتطبيق بينبه على إن بعض
  الدول مقيّدة على APIs الخدمات دي. عندك VPN شغّال على الجهاز دلوقتي — ده بيساعد.
- **جودة الصوت** بتختلف حسب الإضافة والاشتراك.
- **دعم lyrics**: التطبيق فيه مزوّدات مدمجة (LRCLIB, lrc.red, LyricsPlus, Apple Music, Mornye)
  بتشتغل حتى لو ما ثبّتش أي إضافة.

---

## 🔐 السلامة والتحقق (Verification)

كل ملف `.sflx` تم التحقق من الـ SHA-256 مقابل الريبو الرسمي قبل النشر:

```bash
# مثال: تحقق من ملف واحد
curl -sL https://raw.githubusercontent.com/Akramx15/mornye-extensions/main/extensions/deezer.sflx -o d.sflx
sha256sum d.sflx
# لازم يطابق الـ sha256 الموجود في registry.json
```

الـ `registry.json` فيه الـ hash لكل إضافة، والتطبيق نفسه بيتحقق من الـ hash وقت التثبيت.

---

## 📁 محتويات الريبو

```
mornye-extensions/
├── registry.json          # فهرس الإضافات (يقرأه التطبيق)
├── extensions/
│   ├── amazon.sflx
│   ├── apple-music.sflx
│   ├── deezer.sflx
│   └── ... (12 ملف)
└── README.md
```

صيغة إضافة Mornye: `manifest.json` + `index.js` داخل ملف `.spotiflac-ext`/`.sflx`.
لازم تضيف إضافة جديدة؟ شوف [دليل التطوير الرسمي](https://mornye.com/docs).

---

## 🙏 الإسناد / Attribution

- الملفات منسوخة (mirror) من الريبو الرسمي:
  [`zarzet/SpotiFLAC-Extension`](https://github.com/zarzet/SpotiFLAC-Extension) (رخصة Apache-2.0)
- الفهرس مبني على [`mornyeapp/Mornye-Extension`](https://github.com/mornyeapp/Mornye-Extension)
- التطبيق: [`mornyeapp/Mornye`](https://github.com/mornyeapp/Mornye) — MIT
- كل الحقوق محفوظة لأصحابها. هذا الريبو للأ uso العائلي فقط.

---

<div align="center">

**Made with ❤️ لأخوي**

</div>
