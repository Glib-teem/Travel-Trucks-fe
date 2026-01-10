TravelTrucks - Кемпер Оренда

🚐 Фронтенд для сервісу оренди кемперів. Next.js + TypeScript. Бекенд-фільтрація, Zustand, форма бронювання з валідацією.

✨ Функціонал

**Головна**`: Банер → Каталог
**Каталог**: Фільтри (локація/тип/AC/кухня), пагінація, обрані
**Деталі кемпера**: Features/Reviews, бронювання + toast

✅ Адаптивний дизайн

✅ localStorage для обраних

🛠 Стек
bash
Next.js 16.1.1 React 19.2.3 TypeScript 5.9.3
Zustand 5.0.9 Axios 1.13.2 react-hook-form 7.70
Yup 1.7.1 react-hot-toast 2.6 modern-normalize 3

📂 Структура

Travel-Trucks-fe/
├── app/ # Router: /, /catalog, /catalog/[id]
├── components/ # CamperCard, BookingForm, Filters
├── services/ # api.ts (Axios)
├── store/ # zustand stores
├── types/ # Camper interface
├── utils/ # helpers
├── public/ # images
├── next.config.js
└── tsconfig.json

🚀 Quick Start
bash
git clone https://github.com/Glib-teem/Travel-Trucks-fe.git
cd Travel-Trucks-fe
npm i
npm run dev

API: NEXT_PUBLIC_API_URL=https://66b1f8e71ca8ad33d4f5f63e.mockapi.io

🔌 API
text
GET /campers?location=Kyiv&AC=true
GET /campers/1

🧠 Zustand
ts
// store/campers.ts
const campersStore = create((set) => ({
campers: [],
filters: { location: '', type: '', AC: false },
favorites: []
}))

🎨 Фічі
✅ Бекенд фільтрація/пагінація
✅ Форма з Yup + react-hook-form
✅ Toast успіху бронювання
✅ Ціни: 8000 → 8,000.00
✅ DRY компоненти
✅ TypeScript типи

🌐 Деплой
text
npm run build
vercel --prod
Live: travel-trucks-fe.vercel.app
​

👨‍💻 Автор
Glib Aliksieienko
🌍 Житомир| 💻 Junior Fullstack
github.com/Glib-teem
​
