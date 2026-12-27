<p align="center">
  <img src="docs/logo.png" width="112" alt="Transcript Saver logo">
</p>

<h1 align="center">Transcript Saver</h1>

<p align="center">
  Save the captions of the video you're watching as a clean, timestamped transcript.<br>
  TXT, SRT or VTT. Download it or copy it in one click.
</p>

<p align="center">
  <a href="https://chromewebstore.google.com/detail/transcript-saver/lmbjoiinbdcdofpmpkmfidogooechpki"><img src="https://img.shields.io/chrome-web-store/v/lmbjoiinbdcdofpmpkmfidogooechpki?label=Chrome%20Web%20Store&color=0071e3" alt="Chrome Web Store"></a>
  <a href="../../releases/latest"><img src="https://img.shields.io/github/v/release/yavuzmeteafsar/transcript-saver?label=release&color=0071e3" alt="Latest release"></a>
  <a href="../../actions/workflows/ci.yml"><img src="https://github.com/yavuzmeteafsar/transcript-saver/actions/workflows/ci.yml/badge.svg" alt="Tests"></a>
  <img src="https://img.shields.io/badge/Chrome-Manifest%20V3-0071e3" alt="Manifest V3">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-0071e3" alt="MIT license"></a>
</p>

<p align="center">
  <a href="https://chromewebstore.google.com/detail/transcript-saver/lmbjoiinbdcdofpmpkmfidogooechpki"><b>Add to Chrome from the Chrome Web Store</b></a>
</p>

<p align="center">
  <b>English</b> · <a href="#türkçe">Türkçe</a>
</p>

<p align="center">
  <img src="docs/en-main.png" width="720" alt="Transcript Saver popup in light and dark mode">
</p>

## Features

- **The video on screen:** the popup shows the video in your current tab, with its thumbnail, title, channel and length
- **Caption language picker:** every caption track the video has is listed; creator-made tracks come first and auto-generated ones are marked
- **Preferred languages:** choose up to three languages in settings and the first one the video has is picked for you
- **Three formats:** TXT for reading or pasting into an AI assistant, SRT for players and editors, VTT for web players
- **AI mode:** removes noise lines like `[Music]` or `[Applause]` and filler sounds, and groups TXT into readable paragraphs of about 30 seconds
- **Download or copy:** save a file, or put the whole transcript on your clipboard
- **Clean auto-captions:** the rolling, repeated lines of auto-generated captions are merged into single lines
- **Light and dark mode:** follows your system, or pick one in settings
- **English and Turkish interface**
- **Text only, nothing leaves your browser:** no video or audio downloads, no server, no tracking, no account

## Screenshots

### Formats and AI mode

The selected format always tells you what it's for. AI mode can be turned off when you want the captions exactly as they are.

<p align="center">
  <img src="docs/en-formats.png" width="720" alt="SRT selected with AI mode off, and VTT selected in dark mode">
</p>

| Format | What you get | Best for |
| --- | --- | --- |
| **TXT** | Title, link and language on top, then `[mm:ss] text` lines (or paragraphs in AI mode) | Reading, notes, pasting into an AI assistant |
| **SRT** | Numbered cues with `00:04:31,200 --> 00:04:34,800` timings | VLC, IINA, Premiere, DaVinci Resolve |
| **VTT** | `WEBVTT` file with `00:04:31.200 --> 00:04:34.800` timings | Adding captions to a video on your own website |

### Settings

Pick your preferred caption languages, choose whether the list shows only those, and switch between system, light and dark appearance.

<p align="center">
  <img src="docs/en-settings.png" width="720" alt="Settings panel in light and dark mode">
</p>

### Helpful states

The popup tells you what to do when there's nothing to save yet.

<p align="center">
  <img src="docs/en-states.png" width="900" alt="No video tab, no video on this page, and no captions states">
</p>

## Installation

### From the Chrome Web Store (recommended)

Install [Transcript Saver from the Chrome Web Store](https://chromewebstore.google.com/detail/transcript-saver/lmbjoiinbdcdofpmpkmfidogooechpki) and click **Add to Chrome**. Updates arrive automatically.

### Manually from a release

1. Download `transcript-saver-v1.0.1.zip` from the [latest release](../../releases/latest) and unzip it.
2. Open `chrome://extensions` in Chrome.
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and select the unzipped `transcript-saver` folder.
5. Pin the extension from the puzzle icon in the toolbar.

Either way, if a video tab was already open, reload it once.

## Usage

1. Open a video.
2. Click the extension icon.
3. Pick the caption language and the format.
4. Click **Download** or **Copy**.

Files are saved to your Downloads folder as `Video title [videoId] lang.ext`. Auto-generated tracks end with `-auto`.

## How it works

The video page already holds the list of caption tracks for its player. The extension reads that list inside the page, fetches the track you pick the same way the player does when you turn captions on, and converts it in the popup. If the page needs a player token for caption requests, the extension briefly turns captions on so the player creates one, then puts your caption setting back.

In AI mode, paragraph breaks are placed at the most likely sentence boundary near each 30-second mark, using pauses, punctuation and capitalised sentence starts, and avoiding breaks inside formulas or after connecting words. Auto-generated captions usually have no punctuation, so some breaks can still land mid-sentence.

| File | Role |
| --- | --- |
| `main.js` | Runs in the page: reads caption tracks, fetches and cleans captions |
| `bridge.js` | Connects the popup to the page |
| `popup.html` / `popup.js` | The popup, settings, AI mode and TXT/SRT/VTT conversion |
| `theme.js` | Applies the saved light or dark choice before the popup draws |

`python tests/e2e.py` loads the extension in Chromium against a made-up YouTube page and checks the whole path (it needs `pip install playwright` and `python -m playwright install chromium`). GitHub Actions runs it on every push. Pushing a version tag such as `v1.0.2` (matching `manifest.json`) attaches the zip, a Chrome Web Store zip and `SHA256SUMS.txt` to a draft release.

## Privacy

Transcript Saver sends no data anywhere. It has no server and no analytics. The caption text of the video you pick is processed only in your browser. Your settings (interface language, preferred caption languages, format, AI mode, appearance) are stored only in your browser. Full policy: [Privacy Policy](https://yavuzmeteafsar.github.io/transcript-saver/privacy.html).

## Troubleshooting

- **"Tab not ready":** reload the video tab.
- **"No captions":** the video has no caption track. The extension does not transcribe audio.
- **"Captions came back empty":** play the video for a second, then try again.
- **It stopped working:** the site changes often. Please [open an issue](../../issues) and include the browser console output.

## Disclaimer

Transcript Saver is an independent project. It is **not affiliated with, endorsed by, or connected to YouTube or Google**. All trademarks belong to their respective owners.

The extension only reads caption text that the player already provides for the video you are watching. It does not download video or audio, and it does not bypass any access control. Respect creators' rights and the site's terms of service.

## License

The code is released under the [MIT License](LICENSE).

The MIT License covers the code only. The **Transcript Saver** name and logo are not licensed for use in other projects or store listings.

---

<h2 id="türkçe">Türkçe</h2>

İzlediğin videonun altyazısını temiz ve zaman damgalı bir transkript olarak kaydeden Chrome eklentisi. TXT, SRT ya da VTT olarak tek tıkla indir veya kopyala.

<p align="center">
  <img src="docs/tr-main.png" width="720" alt="Transcript Saver penceresi, açık ve koyu tema">
</p>

### Özellikler

- **Ekrandaki video:** pencere, açık sekmedeki videoyu küçük resmi, başlığı, kanalı ve süresiyle gösterir
- **Altyazı dili seçimi:** videodaki bütün altyazılar listelenir; içerik üreticinin eklediği altyazılar önce gelir, otomatik olanlar işaretlenir
- **Tercih edilen diller:** ayarlardan en fazla üç dil seç, videoda olan ilk dil otomatik seçilir
- **Üç biçim:** okumak ya da yapay zekâya vermek için TXT, oynatıcı ve kurgu programları için SRT, web oynatıcıları için VTT
- **AI modu:** `[Müzik]`, `[Alkış]` gibi gürültü satırlarını ve dolgu seslerini atar, TXT'yi yaklaşık 30 saniyelik paragraflara böler
- **İndir veya kopyala:** dosya olarak kaydet ya da bütün transkripti panoya al
- **Temiz otomatik altyazı:** otomatik altyazılardaki kayan, tekrar eden satırlar tek satırda birleştirilir
- **Açık ve koyu tema:** sistemi takip eder ya da ayarlardan seçersin
- **Türkçe ve İngilizce arayüz**
- **Sadece metin, hiçbir şey tarayıcıdan çıkmaz:** video ya da ses indirmez, sunucu yok, takip yok, hesap yok

### Biçimler ve AI modu

Seçili biçimin altında ne işe yaradığı yazar. Altyazıyı olduğu gibi almak istersen AI modunu kapatabilirsin.

<p align="center">
  <img src="docs/tr-formats.png" width="720" alt="AI modu kapalıyken SRT, koyu temada VTT">
</p>

| Biçim | Ne verir | Ne için |
| --- | --- | --- |
| **TXT** | Üstte başlık, link ve dil; altında `[dk:sn] metin` satırları (AI modunda paragraflar) | Okumak, not almak, yapay zekâya yapıştırmak |
| **SRT** | Numaralı satırlar, `00:04:31,200 --> 00:04:34,800` zamanlarıyla | VLC, IINA, Premiere, DaVinci Resolve |
| **VTT** | `WEBVTT` dosyası, `00:04:31.200 --> 00:04:34.800` zamanlarıyla | Kendi sitendeki bir videoya altyazı eklemek |

### Ayarlar

Tercih ettiğin altyazı dillerini seç, listede sadece onların görünüp görünmeyeceğine karar ver, görünümü sistem, açık ya da koyu yap.

<p align="center">
  <img src="docs/tr-settings.png" width="720" alt="Ayarlar paneli, açık ve koyu tema">
</p>

### Yönlendiren ekranlar

Kaydedilecek bir şey yoksa pencere ne yapman gerektiğini söyler.

<p align="center">
  <img src="docs/tr-states.png" width="900" alt="Video sekmesi yok, sayfada video yok ve altyazı yok ekranları">
</p>

### Kurulum

#### Chrome Web Store'dan (önerilen)

[Transcript Saver'ı Chrome Web Store'dan](https://chromewebstore.google.com/detail/transcript-saver/lmbjoiinbdcdofpmpkmfidogooechpki) aç ve **Chrome'a ekle**'ye bas. Güncellemeler otomatik gelir.

#### Sürüm dosyasından elle

1. [Son sürüm](../../releases/latest) sayfasından `transcript-saver-v1.0.1.zip` dosyasını indirip aç.
2. Chrome'da `chrome://extensions` adresini aç.
3. Sağ üstten **Geliştirici modu**nu aç.
4. **Paketlenmemiş öğe yükle**'ye tıklayıp açtığın `transcript-saver` klasörünü seç.
5. Araç çubuğundaki yapboz simgesinden eklentiyi sabitle.

İki yolda da video sekmesi önceden açıksa bir kez yenile.

### Kullanım

1. Bir video aç.
2. Eklenti simgesine tıkla.
3. Altyazı dilini ve biçimi seç.
4. **İndir** ya da **Kopyala**'ya bas.

Dosyalar İndirilenler klasörüne `Video başlığı [videoId] dil.uzantı` adıyla kaydedilir. Otomatik altyazılarda adın sonuna `-auto` eklenir.

### Nasıl çalışır

Video sayfası, oynatıcının altyazı listesini zaten içinde tutar. Eklenti bu listeyi sayfanın içinden okur, seçtiğin altyazıyı oynatıcının altyazı açtığında yaptığı gibi alır ve pencerede istediğin biçime çevirir. Sayfa altyazı istekleri için oynatıcı jetonu isterse, eklenti oynatıcının jeton üretmesi için altyazıyı kısa bir süre açar, sonra senin altyazı ayarını geri getirir.

AI modunda paragraflar her 30 saniyenin çevresindeki en olası cümle sınırından bölünür. Bunun için duraklara, noktalamaya ve büyük harfle başlayan cümlelere bakılır; formüllerin ortasından ve bağlaçlardan sonra bölünmez. Otomatik altyazılarda genelde noktalama olmadığı için bazı bölmeler yine cümle ortasına düşebilir.

`python tests/e2e.py` eklentiyi Chromium'da uydurma bir YouTube sayfasına karşı yükler ve bütün akışı kontrol eder (`pip install playwright` ve `python -m playwright install chromium` gerekir). GitHub Actions bunu her push'ta çalıştırır. `manifest.json` ile aynı bir sürüm etiketi push etmek (ör. `v1.0.2`) zip'i, Chrome Web Store zip'ini ve `SHA256SUMS.txt` dosyasını taslak bir release'e ekler.

### Gizlilik

Transcript Saver hiçbir veriyi bir yere göndermez. Sunucusu ve analiz aracı yoktur. Seçtiğin videonun altyazı metni yalnızca tarayıcında işlenir. Ayarların (arayüz dili, tercih edilen altyazı dilleri, biçim, AI modu, görünüm) sadece tarayıcında saklanır. Politikanın tamamı: [Gizlilik Politikası](https://yavuzmeteafsar.github.io/transcript-saver/privacy.html#tr).

### Sorun giderme

- **"Sekme hazır değil":** video sekmesini yenile.
- **"Altyazı yok":** videoda altyazı yok. Eklenti sesten transkript çıkarmaz.
- **"Altyazı boş geldi":** videoyu bir saniye oynatıp tekrar dene.
- **Çalışmayı bıraktı:** site sık değişiyor. Tarayıcı konsol çıktısıyla bir [issue aç](../../issues).

### Uyarı

Transcript Saver bağımsız bir projedir. **YouTube veya Google ile bağlantılı değildir, onlar tarafından desteklenmez.** Tüm markalar sahiplerine aittir.

Eklenti yalnızca oynatıcının izlediğin video için zaten sağladığı altyazı metnini okur. Video ya da ses indirmez, hiçbir erişim kontrolünü aşmaz. İçerik üreticilerin haklarına ve sitenin kullanım şartlarına saygı göster.

### Lisans

Kod [MIT Lisansı](LICENSE) ile yayınlanmıştır.

MIT Lisansı yalnızca kodu kapsar. **Transcript Saver** adı ve logosu başka projelerde ya da mağaza sayfalarında kullanılamaz.
