# PC MARKET

React + Vite asosida yaratilgan frontend internet-do‘kon demo loyihasi.

## Ishga tushirish

1. ZIP faylni oching.
2. Loyiha papkasida terminal oching.
3. Quyidagilarni bajaring:

```bash
npm install
npm run dev
```

4. Terminal ko‘rsatgan manzilni brauzerda oching (odatda http://localhost:5173).

## Demo admin kirish

- Manzil: `/admin/login`
- Login: `admin`
- Parol: `pcmarket123`

> Bu faqat frontend demo. Haqiqiy xavfsizlik uchun backend autentifikatsiyasi kerak.

## Mavjud imkoniyatlar

- Mahsulot katalogi, qidiruv, kategoriya va narx filtri
- Mahsulot tafsilotlari
- Savatcha va sevimlilar (LocalStorage)
- Mahsulotlarni solishtirish
- PC Builder (demo konfigurator)
- Checkout va buyurtma tasdiqlash (demo)
- Admin panel: statistika, mahsulot CRUD, buyurtmalar, kategoriyalar, mijozlar, xabarlar, sozlamalar
- Responsive dark dizayn

## Eslatma

Buyurtma, foydalanuvchi va admin ma’lumotlari brauzer LocalStorage ichida saqlanadi. Bu haqiqiy savdo yoki xavfsiz backend emas.

## Papkalar strukturasi

```text
pc-market/
├── public/
│   ├── favicon.svg
│   └── images/
├── src/
│   ├── admin/
│   ├── components/
│   ├── context/
│   ├── data/
│   ├── pages/
│   ├── utils/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```


## Yangi katalog
Ushbu versiyada 60 ta qo‘shimcha mahsulot va yangi kategoriyalar qo‘shildi. Mahsulotlar brauzer LocalStorage’iga bir marta yangilanadi.


## React mavzulari va GitHub amaliyoti

Batafsil qo‘llanma: [REACT_TOPICS.md](./REACT_TOPICS.md). Unda React Router DOM, Props, Context API, Browser Storage, useReducer, Performance Optimization va Git/GitHub buyruqlari tushuntirilgan.
