# O'rolboy Jumanazarov — Portfolio

Zamonaviy, tezkor va animatsiyali shaxsiy portfolio sayt. Uch tilda ishlaydi: **O'zbek (uz)**, **Русский (ru)**, **English (en)**.

## Texnologiyalar

- **React 19** + **Vite** — tezkor yig‘ish va komponentli arxitektura
- **Tailwind CSS 4** — zamonaviy va moslashuvchan uslublar
- **GSAP 3** (`timeline`, `ScrollTrigger`, `matchMedia`) — silliq scroll va ekran o‘lchamiga mos animatsiyalar

## Ishga tushirish

```bash
npm install
npm run dev        # lokal server: http://localhost:5173
npm run build      # production build (dist/ papkasi)
npm run preview    # build natijasini ko'rish
```

## Bo'limlar

| Bo'lim | Tavsif |
|--------|--------|
| Navbar | Scroll'da fon o'zgaradi, mobil menyu, til almashtirish |
| Hero | Video fon (sichqoncha bilan scrub), matn va texnologiya chiplari |
| Men haqimda | Scroll bilan 3D ikonkalar uchishi, keyin doimiy yengil suzish |
| Ko'nikmalar | Progress bar animatsiyasi |
| Loyihalar | Har bir loyiha kartasi, screenshotlar kolaji |
| Galereya | CSS 3D baraban: sudrash, klaviatura yoki sensorli ekran bilan aylantiriladi |
| Logo marquee | CSS orqali doimiy siljish |
| Xizmatlar | Kartochkalar ketma-ket paydo bo'lishi |
| Footer | Aloqa va nusxalash tugmasi |

Foydalanuvchi qurilmasida **"harakatni kamaytirish" (prefers-reduced-motion)** yoqilgan bo'lsa, animatsiyalar o'chiriladi va kontent darhol ko'rinadi.

## Tuzilma

```
src/
├── components/      # Sahifa bo'limlari
├── data/            # Matnlar va ma'lumotlar
├── hooks/           # useGsapAnimation — GSAP uchun umumiy hook
├── App.jsx
├── main.jsx
└── index.css
public/
├── dev-icons-3d.png # About bo'limidagi 3D ikonkalar
└── favicon.svg
```

## Muallif

O'rolboy Jumanazarov — jumanazarovorol67@gmail.com · [github.com/orolboy-dev](https://github.com/orolboy-dev)
