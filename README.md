# 🐾 PetClinic

> **Book appointments. Shop for your pet. Track everything.** A full-stack veterinary clinic & pet store — all in one place.

A bilingual (Persian / RTL) demo app: a beautiful React storefront backed by your own Express + MongoDB API. 

>  برای مستندات کامل فارسی به [پایین صفحه](#-پتکلینیک) بروید.

## ✨ Features

### 📅 Appointments

- **3-step booking** — pick a service, choose a date on the Persian (Jalali) calendar, enter your details.
- **Tracking codes** — every booking gets a 6-character code to follow its status.

### 🛍️ Shop

- **Product catalog** — food, medicine, accessories, hygiene & supplements with search and category filters.
- **Cart & checkout** — persistent local cart, mock checkout (no real payment), email confirmation.

### 📦 Order & Appointment Tracking

- **One code, two flows** — track both orders and appointments from the same page.
- **Status timeline** — visual progress from “pending” to “delivered” / “completed”.

### ⚙️ Admin Panel

- **Dashboard** — revenue, orders and appointment stats at a glance.
- **CRUD** — manage products (with image upload), update order & appointment statuses.

## 🛠️ Tech Stack

| Layer    | Technology                             |
| -------- | -------------------------------------- |
| Frontend | React 19, Vite, Tailwind CSS v3        |
| UI       | shadcn/ui, Radix UI, framer-motion     |
| Data     | TanStack Query, Browser Fetch API      |
| Backend  | Node.js, Express 5                     |
| Database | MongoDB (Mongoose) — MongoDB Atlas     |
| Uploads  | Multer (local disk, served statically) |

## 📁 Project Structure

```
VeTCare/
├── frontend/                 # React SPA (Vite + Tailwind, RTL)
│   └── src/
│       ├── api/              # client.js, entities.js, integrations.js (replaces base44)
│       ├── components/       # UI, home, shop, admin, shared (cart)
│       ├── pages/            # Home, Shop, ProductDetail, Cart, Checkout,
│       │                     #   Appointment, TrackOrder, AdminPanel, Services
│       ├── lib/              # query client, PageNotFound
│       ├── utils/            # createPageUrl
│       └── pages.config.js   # route name -> page component map
└── backend/                  # Express API + MongoDB (flat layout)
    ├── server.js             # entry point
    ├── app.js                # express app, middleware, routes, SPA fallback
    ├── config/db.js          # mongoose connection
    ├── models/               # Product, Order, Appointment (+ shared schema opts)
    ├── controllers/          # generic CRUD controller factory
    ├── routes/               # products, orders, appointments, upload, email
    ├── middleware/           # multer upload config
    └── seed.js               # sample products
```

## ⚡ Quick Start

**1. Backend** (http://localhost:3001):

```bash
cd backend
npm install
cp .env.example .env        # then set MONGODB_URI to your Atlas connection string
npm run seed                # (optional) load sample products
npm run dev                 # auto-restarts on changes (or: npm start)
```

**2. Frontend** (http://localhost:5173):

```bash
cd frontend
npm install
npm run dev
```

The Vite dev server proxies `/api` and `/uploads` to the backend, so everything just works.

## 🔧 Configuration

**Backend** (`backend/.env`):

| Variable      | Default                       | Purpose                                       |
| ------------- | ----------------------------- | --------------------------------------------- |
| `PORT`        | `3001`                        | Port the API listens on                       |
| `MONGODB_URI` | `mongodb://127.0.0.1/vetcare` | MongoDB connection string (Atlas or local)    |
| `PUBLIC_DIR`  | `../frontend/dist`            | Built frontend to serve (single-service mode) |

**Frontend** (`frontend/.env`, optional):

| Variable       | Default | Purpose                                                    |
| -------------- | ------- | ---------------------------------------------------------- |
| `VITE_API_URL` | `/api`  | API base URL (only needed if the API is on another origin) |

## 🗺️ API Routes

All routes live under `/api`:

```
GET    /api/products            # list (supports ?sort=-created_date, ?featured=true, ?id=)
GET    /api/products/:id
POST   /api/products
PUT    /api/products/:id
DELETE /api/products/:id

GET    /api/orders              # list / filter (?tracking_code=ABC123)
POST   /api/orders
PUT    /api/orders/:id          # e.g. update status
DELETE /api/orders/:id

GET    /api/appointments        # list / filter (?tracking_code=ABC123)
POST   /api/appointments
PUT    /api/appointments/:id
DELETE /api/appointments/:id

POST   /api/upload              # multipart image upload -> { file_url }
POST   /api/email               # mock email (logs to console; no real SMTP)
GET    /api/health
```

Records come back in a friendly shape — `{ id, ...fields, created_date, updated_date }` — so the frontend never has to know about MongoDB’s `_id`.

## 💳 A Note on Payments

This is a **mock** shop. Checkout creates an order with a fake `payment_authority` and does **not** charge anything — there is no real payment gateway.

## 🚀 Production

Build the frontend and let the backend serve it from a single origin:

```bash
cd frontend && npm run build      # outputs frontend/dist
cd ../backend && npm start        # serves dist/ when present, plus the API
```

---

_Care for your pets. Build something lovely. 🐾✨_

<br>

<div dir="rtl">

# 🐾 پت‌کلینیک

> **نوبت بگیر. برای حیوان خانگی‌ات خرید کن. همه‌چیز را پیگیری کن.** یک کلینیک دامپزشکی و فروشگاه حیوانات خانگی تمام‌پشته — همه در یک‌جا.

یک اپلیکیشن نمونهٔ دوزبانه (فارسی / راست‌به‌چپ): فروشگاهی زیبا با React که روی API اختصاصی شما بر بستر Express و MongoDB کار می‌کند. این پروژه ابتدا روی base44 ساخته شد و اکنون کاملاً مستقل، خودمیزبان و آمادهٔ استقرار توسط شماست.

> 🇬🇧 **English?** برای مستندات کامل انگلیسی به [بالای صفحه](#-petclinic) بروید.

## ✨ امکانات

### 📅 نوبت‌دهی

- **رزرو سه‌مرحله‌ای** — انتخاب خدمت، انتخاب تاریخ روی تقویم شمسی (جلالی)، و وارد کردن مشخصات.
- **کد رهگیری** — برای هر نوبت یک کد ۶ کاراکتری صادر می‌شود تا وضعیت آن را دنبال کنید.

### 🛍️ فروشگاه

- **کاتالوگ محصولات** — غذا، دارو، لوازم جانبی، بهداشتی و مکمل، همراه با جستجو و فیلتر دسته‌بندی.
- **سبد خرید و تسویه** — سبد خرید ماندگار، تسویهٔ آزمایشی (بدون پرداخت واقعی)، و تأیید ایمیلی.

### 📦 پیگیری سفارش و نوبت

- **یک کد، دو مسیر** — پیگیری سفارش و نوبت از یک صفحهٔ مشترک.
- **خط زمانی وضعیت** — نمایش تصویری پیشرفت از «در انتظار» تا «تحویل/تکمیل».

### ⚙️ پنل مدیریت

- **داشبورد** — درآمد، سفارش‌ها و آمار نوبت‌ها در یک نگاه.
- **مدیریت کامل** — مدیریت محصولات (با آپلود تصویر) و تغییر وضعیت سفارش‌ها و نوبت‌ها.

## 🛠️ پشتهٔ فناوری

| لایه        | فناوری                                  |
| ----------- | --------------------------------------- |
| فرانت‌اند   | React 19، Vite، Tailwind CSS v3         |
| رابط کاربری | shadcn/ui، Radix UI، framer-motion      |
| داده        | TanStack Query، Browser Fetch API       |
| بک‌اند      | Node.js، Express 5                      |
| پایگاه‌داده | MongoDB (Mongoose) — MongoDB Atlas      |
| آپلود       | Multer (دیسک محلی، سرو به‌صورت استاتیک) |

## 📁 ساختار پروژه

```
VeTCare/
├── frontend/                 # اپ تک‌صفحه‌ای React (Vite + Tailwind، راست‌به‌چپ)
│   └── src/
│       ├── api/              # client.js، entities.js، integrations.js (جایگزین base44)
│       ├── components/       # رابط کاربری، صفحهٔ اصلی، فروشگاه، ادمین، اشتراکی (سبد خرید)
│       ├── pages/            # خانه، فروشگاه، جزئیات محصول، سبد، تسویه،
│       │                     #   نوبت‌دهی، پیگیری، پنل مدیریت، خدمات
│       ├── lib/              # کلاینت کوئری، صفحهٔ ۴۰۴
│       ├── utils/            # createPageUrl
│       └── pages.config.js   # نگاشت نام مسیر به کامپوننت صفحه
└── backend/                  # API بر بستر Express + MongoDB (ساختار تخت)
    ├── server.js             # نقطهٔ ورود
    ├── app.js                # اپ Express، میدل‌ور، مسیرها، fallback مخصوص SPA
    ├── config/db.js          # اتصال mongoose
    ├── models/               # Product، Order، Appointment (+ تنظیمات اسکیمای مشترک)
    ├── controllers/          # کارخانهٔ کنترلر CRUD عمومی
    ├── routes/               # محصولات، سفارش‌ها، نوبت‌ها، آپلود، ایمیل
    ├── middleware/           # تنظیمات آپلود multer
    └── seed.js               # محصولات نمونه
```

## ⚡ شروع سریع

**۱. بک‌اند** (http://localhost:3001):

```bash
cd backend
npm install
cp .env.example .env        # سپس MONGODB_URI را با رشتهٔ اتصال Atlas خود تنظیم کنید
npm run seed                # (اختیاری) بارگذاری محصولات نمونه
npm run dev                 # با هر تغییر به‌صورت خودکار ری‌استارت می‌شود (یا: npm start)
```

**۲. فرانت‌اند** (http://localhost:5173):

```bash
cd frontend
npm install
npm run dev
```

سرور توسعهٔ Vite مسیرهای `/api` و `/uploads` را به بک‌اند پراکسی می‌کند؛ پس همه‌چیز بدون تنظیم اضافی کار می‌کند.

## 🔧 پیکربندی

**بک‌اند** (`backend/.env`):

| متغیر         | پیش‌فرض                       | کاربرد                                           |
| ------------- | ----------------------------- | ------------------------------------------------ |
| `PORT`        | `3001`                        | پورتی که API روی آن گوش می‌دهد                   |
| `MONGODB_URI` | `mongodb://127.0.0.1/vetcare` | رشتهٔ اتصال MongoDB (Atlas یا محلی)              |
| `PUBLIC_DIR`  | `../frontend/dist`            | فرانت‌اند بیلد‌شده برای سرو شدن (حالت تک‌سرویسی) |

**فرانت‌اند** (`frontend/.env`، اختیاری):

| متغیر          | پیش‌فرض | کاربرد                                                       |
| -------------- | ------- | ------------------------------------------------------------ |
| `VITE_API_URL` | `/api`  | آدرس پایهٔ API (فقط وقتی API روی دامنهٔ دیگری باشد لازم است) |

## 🗺️ مسیرهای API

همهٔ مسیرها زیر `/api` قرار دارند:

```
GET    /api/products            # فهرست (پشتیبانی از ?sort=-created_date و ?featured=true و ?id=)
GET    /api/products/:id
POST   /api/products
PUT    /api/products/:id
DELETE /api/products/:id

GET    /api/orders              # فهرست / فیلتر (?tracking_code=ABC123)
POST   /api/orders
PUT    /api/orders/:id          # مثلاً تغییر وضعیت
DELETE /api/orders/:id

GET    /api/appointments        # فهرست / فیلتر (?tracking_code=ABC123)
POST   /api/appointments
PUT    /api/appointments/:id
DELETE /api/appointments/:id

POST   /api/upload              # آپلود تصویر چندبخشی -> { file_url }
POST   /api/email               # ایمیل آزمایشی (فقط در کنسول لاگ می‌شود؛ بدون SMTP واقعی)
GET    /api/health
```

پاسخ‌ها به شکل ساده برمی‌گردند — `{ id, ...fields, created_date, updated_date }` — تا فرانت‌اند هرگز درگیر `_id` مونگو نشود.

## 💳 دربارهٔ پرداخت

این یک فروشگاه **آزمایشی** است. تسویه‌حساب یک سفارش با شناسهٔ پرداخت ساختگی (`payment_authority`) ایجاد می‌کند و **هیچ مبلغی دریافت نمی‌شود** — درگاه پرداخت واقعی وجود ندارد.

## 🚀 استقرار (Production)

فرانت‌اند را بیلد کنید و اجازه دهید بک‌اند آن را از یک دامنهٔ واحد سرو کند:

```bash
cd frontend && npm run build      # خروجی در frontend/dist
cd ../backend && npm start        # در صورت وجود dist/ آن را به‌همراه API سرو می‌کند
```

---

_مراقب حیوانات خانگی‌ات باش. چیز قشنگی بساز. 🐾✨_

</div>
