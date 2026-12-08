# web-site-okul

Okullar icin hazirlanmis, veritabani gerektirmeyen kurumsal web sitesi sablonu. React 19, Vite, Tailwind CSS v4 ve motion ile gelistirilmistir.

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
