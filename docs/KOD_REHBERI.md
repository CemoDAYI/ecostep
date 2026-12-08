# EcoStep – Türkçe Kod Rehberi (Cemal için)

Bu dosya projeyi adım adım anlatır. Sınavda hoca **her üyeye kodun tamamından** soru soracak,
o yüzden her dosyanın ne yaptığını bilmen gerekiyor.

---

## 1. Projeyi bilgisayarında çalıştırma

1. **Node.js** kur: https://nodejs.org → "LTS" sürümünü indir, kur.
2. `EcoStep` klasörünü VS Code ile aç.
3. VS Code'da **Terminal → New Terminal** aç ve yaz:
   ```
   npm install
   ```
   (Sadece ilk sefer. Gerekli paketleri `node_modules` klasörüne indirir.)
4. Sonra:
   ```
   npm run dev
   ```
5. Terminalde çıkan adresi aç: **http://localhost:5173**

Durdurmak için terminalde `Ctrl + C`.

---

## 2. Uygulama ne yapıyor? (Sunumda söyleyeceğin cümle)

> "EcoStep is a web app that helps students calculate their weekly carbon footprint,
> shows where it comes from, gives personal tips, and compares them with other students."

Türkçesi: Öğrencinin haftalık **carbon footprint**'ini (karbon ayak izi) hesaplar, nereden
geldiğini gösterir, kişisel öneri verir ve diğer öğrencilerle karşılaştırır.

**Sayfalar:** Home (ana sayfa), Calculator (hesaplayıcı), Result (sonuç), Community (topluluk),
Tips & Challenges (öneriler ve görevler), About (hakkında).

---

## 3. Dosyalar tek tek

### `index.html`
Tek HTML dosyası. İçinde sadece `<div id="root"></div>` var. React bütün siteyi bu div'in içine çizer.

### `src/main.jsx` – başlangıç noktası
`createRoot(...).render(<App />)` → React'e "App bileşenini root div'ine çiz" der.

### `src/App.jsx` – ana bileşen (EN ÖNEMLİ DOSYA)
- `const [page, setPage] = useState("home")` → hangi sayfa açık. Menüye basınca `setPage("calculator")` olur.
- `const [entries, setEntries] = useState(...)` → kaydedilen tüm hesaplamalar (liste).
- `useEffect(() => { saveEntries(entries) }, [entries])` → `entries` her değiştiğinde localStorage'a kaydeder.
- `handleCalculate(answers)` → form gönderilince çalışır: yeni kayıt oluşturur, listeye ekler, Result sayfasına geçer.
- `{page === "home" && <Home ... />}` → **conditional rendering** (koşullu gösterme): sadece o sayfa açıksa gösterir.

> **Not:** React Router kullanmadık. Sayfa değiştirmeyi basit bir `useState` ile yapıyoruz.

### `src/components/Navbar.jsx` – üst menü
- `LINKS` dizisini `.map()` ile butonlara çevirir.
- Aktif sayfa `active` class'ı alır (yeşil olur).
- Telefonda ☰ butonu menüyü açar/kapatır (`menuOpen` state'i).

### `src/components/BarChart.jsx` – grafik
Kütüphane yok! Sadece `div`'ler. Her çubuğun genişliği = `değer / en büyük değer * 100%`.
`targetValue` verilirse siyah bir çizgi (hedef çizgisi) çizer.

### `src/pages/Calculator.jsx` – form
- Tüm cevaplar tek bir state objesinde: `form`.
- `handleChange` → her input için tek fonksiyon. Input'un `name` özelliğini kullanır:
  `setForm({ ...form, [name]: newValue })` → **spread operator** ile eski cevapları korur, sadece değişeni günceller.
- `validate()` → sayılar mantıklı mı kontrol eder (örn. km 0–300 arası). Hata varsa kırmızı mesaj gösterir.
- `event.preventDefault()` → formun sayfayı yenilemesini engeller.

### `src/utils/calculate.js` – hesaplama formülü
```
toplam = ulaşım + yemek + ev enerjisi + alışveriş + çöp
ulaşım   = günlük km × haftada gün × araç faktörü
yemek    = günlük diyet faktörü × 7
enerji   = ısınma (haftalık) + duş dakikası × 7 × 0.15
alışveriş = aylık kıyafet × 10 / 4.33 + online sipariş × 0.5
çöp      = 3 kg (geri dönüşüm yaparsa 1.5 kg)
```
- `getLevel(total)` → 38 kg altı "Eco Hero", 76 kg altı "On the Way", üstü "Needs Action".
- `getPersonalTips(answers)` → cevaplara bakıp öneriler üretir, her önerinin kaç kg kazandıracağını
  hesaplar, **en çok kazandırandan en aza** sıralar (`sort`) ve ilk 4'ü alır (`slice(0, 4)`).

### `src/utils/stats.js` – ortalamalar
- `getWeekStart(date)` → tarihin haftasının pazartesi gününü bulur (kayıtları haftalara ayırmak için).
- `weeklyAverages(entries)` → kayıtları haftalara gruplar, her haftanın ortalamasını hesaplar.
- `facultyAverages(entries)` → fakülteye göre ortalama, küçükten büyüğe sıralı.
- `average(numbers)` → `reduce` ile toplar, sayıya böler.

### `src/utils/storage.js` – localStorage
Tarayıcıya veri kaydeder. localStorage sadece **yazı (string)** saklar, o yüzden:
- kaydederken `JSON.stringify(...)` (obje → yazı)
- okurken `JSON.parse(...)` (yazı → obje)

### `src/data/` – sabit veriler
- `emissionFactors.js` → her aktivitenin kg CO2 değeri (araba 0.17 kg/km, tramvay 0.03 kg/km...).
- `tips.js` → öneriler ve haftalık görevler.
- `demoEntries.js` → ilk açılışta Community sayfası boş görünmesin diye 12 örnek öğrenci.

### `src/index.css` – tasarım
CSS değişkenleri (`--green`), **Flexbox**, **Grid**, ve `@media (max-width: 760px)` ile telefon uyumu (**responsive**).

---

## 4. Hocanın sorabileceği sorular ve cevapları

| Soru (English) | Cevap |
|---|---|
| What is a component? | A reusable piece of UI, written as a JavaScript function that returns JSX. (Örn. `Navbar`, `BarChart`.) |
| What is state? / What does `useState` do? | Data that can change. When state changes, React re-renders the component. |
| What is `useEffect` used for here? | To save data to localStorage every time `entries` changes (a side effect). |
| What are props? | Data passed from a parent to a child component. Example: `<Result entry={currentEntry} />`. |
| How do you switch pages? | With a `page` state in App.jsx and conditional rendering (`page === "home" && <Home />`). |
| Where is the data stored? | In the browser's localStorage, with `JSON.stringify` and `JSON.parse`. |
| Why `event.preventDefault()`? | To stop the form from reloading the page. |
| What does `map` do? | Creates a new array; we use it to turn data into JSX elements (e.g. menu links). |
| Why do we need `key` in a list? | So React can identify each item and update the list efficiently. |
| How is the footprint calculated? | Sum of 5 categories; each is amount × emission factor. |
| How do you sort tips? | `sort((a, b) => b.saving - a.saving)` – biggest saving first. |
| How is the site responsive? | CSS Grid/Flexbox and a media query for screens under 760px. |
| Accessibility? | Labels for inputs, skip link, `aria-current`, `aria-expanded`, focus outline. |
| Limitation? | No backend: averages only include data in one browser. Future: database + login. |

---

## 5. Sunum planı (5 slayt öneri)

1. **Problem:** Öğrenciler karbon ayak izini bilmiyor + Saraybosna kış hava kirliliği.
2. **Solution:** EcoStep – hesapla, anla, azalt, karşılaştır.
3. **Live demo:** Calculator → Result → Community → Challenges.
4. **Technical:** React, state, localStorage, hesaplama formülü.
5. **Impact & future:** sosyal fayda, ileride veritabanı + gerçek hava kalitesi verisi.
