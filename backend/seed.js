require("dotenv").config();
const connectDB = require("./config/db");
const mongoose = require("mongoose");
const Product = require("./models/Product");

const sampleProducts = [
  {
    title: "غذای خشک سگ رویال کنین",
    price: 850000,
    description: "غذای کامل و متعادل برای سگ‌های بالغ، غنی از پروتئین و ویتامین.",
    image:
      "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=600&q=80",
    stock: 24,
    category: "food",
    featured: true,
  },
  {
    title: "غذای کنسروی گربه",
    price: 95000,
    description: "کنسرو مرغ و ماهی مخصوص گربه، خوش‌طعم و مقوی.",
    image:
      "https://images.unsplash.com/photo-1623387641168-d9803ddd3f35?w=600&q=80",
    stock: 60,
    category: "food",
    featured: true,
  },
  {
    title: "شامپو ضد کک و کنه",
    price: 180000,
    description: "شامپوی بهداشتی برای از بین بردن کک و کنه و درخشندگی پوست و مو.",
    image:
      "https://images.unsplash.com/photo-1607923432780-7a9c30adcb72?w=600&q=80",
    stock: 35,
    category: "hygiene",
    featured: false,
  },
  {
    title: "قطره ضد انگل داخلی",
    price: 220000,
    description: "داروی موثر برای دفع انگل‌های داخلی سگ و گربه.",
    image:
      "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=600&q=80",
    stock: 18,
    category: "medicine",
    featured: false,
  },
  {
    title: "اسباب‌بازی توپ لاستیکی",
    price: 65000,
    description: "توپ مقاوم و بی‌خطر برای بازی و سرگرمی حیوان خانگی شما.",
    image:
      "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=600&q=80",
    stock: 80,
    category: "accessory",
    featured: true,
  },
  {
    title: "مکمل ویتامین و امگا ۳",
    price: 310000,
    description: "مکمل غذایی برای تقویت سیستم ایمنی و سلامت پوست و مو.",
    image:
      "https://images.unsplash.com/photo-1550831107-1553da8c8464?w=600&q=80",
    stock: 28,
    category: "supplement",
    featured: true,
  },
  {
    title: "قلاده چرمی مخصوص سگ",
    price: 145000,
    description: "قلاده با کیفیت و راحت، مناسب پیاده‌روی روزانه.",
    image:
      "https://images.unsplash.com/photo-1605568427561-40dd23c2acea?w=600&q=80",
    stock: 42,
    category: "accessory",
    featured: false,
  },
  {
    title: "خاک گربه معطر",
    price: 120000,
    description: "خاک کلوخه‌شونده با قابلیت جذب بالا و کنترل بو.",
    image:
      "https://images.unsplash.com/photo-1606214174585-fe31582dc6ee?w=600&q=80",
    stock: 50,
    category: "hygiene",
    featured: false,
  },
];

(async () => {
  await connectDB();
  await Product.deleteMany({});
  await Product.insertMany(sampleProducts);
  console.log(`🌱 Seeded ${sampleProducts.length} products.`);
  await mongoose.connection.close();
  process.exit(0);
})();
