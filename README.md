# web-site-okul-admin-panel

Okullar icin hazirlanmis, veritabani gerektirmeyen kurumsal web sitesi sablonu. Kod bilmeyen biri bile tum icerigi yonetim panelinden degistirebilir. React 19, Vite, Tailwind CSS v4 ile gelistirilmistir.

**Canli demo:** https://ismailtatarlarr.github.io/web-site-okul-admin-panel/
**Yonetim paneli:** https://ismailtatarlarr.github.io/web-site-okul-admin-panel/?yonetim

[![Tanitim videosu](tanitim/kapak.jpg)](tanitim/tanitim-videosu.mp4)

Tanitim videosu: [tanitim/tanitim-videosu.mp4](tanitim/tanitim-videosu.mp4) | Sunum: [PowerPoint](tanitim/sunum.pptx), [PDF](tanitim/sunum.pdf)

## Ozellikler

- Ana sayfa ve kampus sayfalarinda tam ekran slaytlar: bilgisayar ve telefon icin ayri gorsel, istege bagli MP4 tanitim videosu.
- Acilir pencere (pop-up): sayfa secimi, baslangic ve bitis tarihi; ziyaretci oturum basina bir kez gorur.
- Ogretmenlerimiz: kampus sayfalarinda kayan serit.
- Iletisim: acilir listeden kampus secimi, ekranda acik harita, yol tarifi ve form.
- Yonetim paneli (`?yonetim`): tum metin, gorsel, menu, kampus, haber ve kadro duzenlenir; her alanin altinda onerilen gorsel boyutu yazar; degisiklikler otomatik kaydedilir.
- Sunucu ve veritabani gerekmez; statik dosya olarak her yerde yayinlanir.

## Calistirma

```
npm install
npm run dev
npm run build
```

## Ozellestirme

Tum icerik `src/data` klasorundeki dosyalardadir. Okul adini, telefonu, e-postayi, kampusleri, haberleri ve metinleri buradan degistirin.

| Dosya | Icerik |
| --- | --- |
| `src/data/schoolData.ts` | Iletisim bilgileri, hero slaytlari, istatistikler, egitim kademeleri, kampusler, haberler |
| `src/data/corporateAndEducation.ts` | Kurumsal sayfalar, yonetim, egitim modeli metinleri |
| `src/data/burslarAndProjeler.ts` | Burslar ve projeler |
| `src/data/ulusalYarismalar.ts` | Ulusal yarismalar |
| `src/data/toplumaFayda.ts` | Topluma fayda programlari |
| `src/data/kurumsalExtras.ts` | Kurumsal kimlik renkleri, logolar, anlasmalar |
| `src/lib/cmsService.ts` | Site geneli varsayilan ayarlar (baslik, menu, alt bilgi) |

Gorseller `src/assets/images` klasorundedir. `gorsel-1.svg`, `gorsel-2.svg`, `gorsel-3.svg` ve `logo.svg` yer tutucudur; kendi gorsellerinizle degistirin.

## Notlar

- Sunucu ve veritabani yoktur. Yonetim paneli `?yonetim` adresinde acilir (ornek: http://localhost:3000/?yonetim). Panel degisiklikleri tarayicida taslak olarak saklar; `content.json` indirip `public/content.json` ile degistirerek yayina alirsiniz.
- Is basvuru formu, e-posta uygulamasini (mailto) acar. Hedef adres `CONTACT_EMAIL` degeridir.
- Kampus sayfalari `?kampus=<id>` adresiyle acilir; her statik sunucuda calisir.

## Yayinlama (GitHub Pages)

`main` dalina her gonderimde `.github/workflows/deploy.yml` siteyi derleyip GitHub Pages'e yayinlar. Ilk seferde depo ayarlarinda **Settings > Pages > Source** degerini **GitHub Actions** yapin.

---

Designed By iso.code
