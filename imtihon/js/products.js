/* ==========================================================================
   SAMSUNG EXPERIENCE — 10 CATEGORIES, 52 PRODUCTS & CLEAN DEVICE RENDERER
   Note: Prices and promotions are illustrative demo data.
   ========================================================================== */

const CATEGORIES_META = [
  { name: 'Smartphones', icon: '📱', subtitle: 'Galaxy S, Z & A seriya' },
  { name: 'Tablets', icon: '📲', subtitle: 'Galaxy Tab S & FE' },
  { name: 'Smart Watches', icon: '⌚', subtitle: 'Galaxy Watch seriya' },
  { name: 'Galaxy Buds', icon: '🎧', subtitle: 'Simsiz naushniklar' },
  { name: 'Samsung TVs', icon: '📺', subtitle: 'Neo QLED, OLED & Frame' },
  { name: 'Monitors', icon: '🖥️', subtitle: 'Odyssey & Smart View' },
  { name: 'Refrigerators', icon: '🧊', subtitle: 'Bespoke AI muzlatkichlar' },
  { name: 'Washing Machines', icon: '🫧', subtitle: 'AI Ecobubble kir yuvish' },
  { name: 'Laptops', icon: '💻', subtitle: 'Galaxy Book Pro & Ultra' },
  { name: 'Accessories', icon: '🔌', subtitle: 'S Pen, quvvatlagich & SSD' }
];

/* Optional local images map: paths are relative to index.html */
const LOCAL_IMAGES = {
  'p-01': 's26-ultra.webp',
  'p-02': 's26+.webp',
  'p-03': 's26.webp'
};

const LOCAL_CATEGORY_IMAGES = {
  'Tablets': 'assets/images/tablets.png',
  'Smart Watches': 'assets/images/smart-watches.jpg',
  'Galaxy Buds': 'assets/images/galaxy-buds.png',
  'Samsung TVs': 'assets/images/samsung-tvs.jpg',
  'Monitors': 'assets/images/monitors.jpg',
  'Refrigerators': 'assets/images/refrigerators.jpg',
  'Washing Machines': 'assets/images/washing-machines.jpg',
  'Laptops': 'assets/images/laptops.jpg',
  'Accessories': 'assets/images/accessories.jpg'
};

const MEGA_MENU_DATA = {
  mobile: {
    title: 'Mobile & Galaxy AI',
    categories: ['Smartphones', 'Tablets', 'Smart Watches', 'Galaxy Buds'],
    featuredIds: ['p-01', 'p-04', 'p-11', 'p-19']
  },
  'tv-audio': {
    title: 'TV, Soundbar & Audio',
    categories: ['Samsung TVs', 'Galaxy Buds'],
    featuredIds: ['p-22', 'p-24', 'p-25', 'p-19']
  },
  appliances: {
    title: 'Bespoke Home Appliances',
    categories: ['Refrigerators', 'Washing Machines'],
    featuredIds: ['p-32', 'p-33', 'p-37', 'p-38']
  },
  computing: {
    title: 'Computing & Displays',
    categories: ['Laptops', 'Monitors', 'Accessories'],
    featuredIds: ['p-42', 'p-43', 'p-27', 'p-52']
  }
};

const HERO_SLIDES = [
  {
    id: 'p-01',
    badge: '✨ GALAXY AI FLAGMAN (DEMO)',
    title: 'Samsung Galaxy S26 Ultra',
    subtitle: 'Titanium korpus, ilg‘or ProVisual kamera tizimi va kundalik vazifalar uchun Galaxy AI aqlli yordamchisi.',
    priceText: '$1,299 (Demo narx)',
    primaryCta: 'Savatga qo‘shish',
    secondaryCta: 'Batafsil ko‘rish'
  },
  {
    id: 'p-04',
    badge: 'FOLDABLE INNOVATION (DEMO)',
    title: 'Samsung Galaxy Z Fold7',
    subtitle: 'Keng ichki displey, nozik buklama konstruksiya va ko‘p oynali ishlashda yangi samaradorlik.',
    priceText: '$1,899 (Demo narx)',
    primaryCta: 'Savatga qo‘shish',
    secondaryCta: 'Batafsil ko‘rish'
  },
  {
    id: 'p-22',
    badge: '8K AI UPSCALING (DEMO)',
    title: 'Samsung Neo QLED 8K TV',
    subtitle: 'Quantum Matrix texnologiyasi va sun’iy intellekt yordamida chuqur kontrast hamda tiniq tasvir.',
    priceText: '$3,499 (Demo narx)',
    primaryCta: 'Savatga qo‘shish',
    secondaryCta: 'Batafsil ko‘rish'
  },
  {
    id: 'p-42',
    badge: 'ULTRA-LIGHT COMPUTING (DEMO)',
    title: 'Samsung Galaxy Book5 Pro',
    subtitle: 'Yorqin AMOLED sensorli ekran, uzoq avtonom ishlash va Galaxy ekotizimi bilan tezkor sinxronizatsiya.',
    priceText: '$1,449 (Demo narx)',
    primaryCta: 'Savatga qo‘shish',
    secondaryCta: 'Batafsil ko‘rish'
  }
];

/* ==========================================================================
   PURE DEVICE VISUAL RENDERER (No text labels, instant load, 100% reliable)
   ========================================================================== */

const _visualCache = new Map();

function drawRoundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function buildDeviceImage(category, accentHex = '#1428A0', variant = 0) {
  const key = `${category}|${accentHex}|${variant}`;
  if (_visualCache.has(key)) return _visualCache.get(key);

  const canvas = document.createElement('canvas');
  canvas.width = 800;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  // Clean studio background
  const bg = ctx.createRadialGradient(400, 300, 30, 400, 320, 460);
  bg.addColorStop(0, '#ffffff');
  bg.addColorStop(0.7, '#f1f5f9');
  bg.addColorStop(1, '#e2e8f0');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 800, 640);

  // Soft floor shadow
  ctx.fillStyle = 'rgba(15, 23, 42, 0.13)';
  ctx.beginPath();
  ctx.ellipse(400, 540, 190, 20, 0, 0, Math.PI * 2);
  ctx.fill();

  // Screen / accent wallpaper gradient
  const wallpaper = ctx.createLinearGradient(200, 100, 600, 520);
  if (variant === 1) {
    wallpaper.addColorStop(0, '#0f172a');
    wallpaper.addColorStop(0.5, '#2563eb');
    wallpaper.addColorStop(1, '#38bdf8');
  } else if (variant === 2) {
    wallpaper.addColorStop(0, '#1e1b4b');
    wallpaper.addColorStop(0.55, accentHex);
    wallpaper.addColorStop(1, '#93c5fd');
  } else {
    wallpaper.addColorStop(0, accentHex);
    wallpaper.addColorStop(0.55, '#3b82f6');
    wallpaper.addColorStop(1, '#0f172a');
  }

  ctx.save();
  ctx.shadowColor = 'rgba(15, 23, 42, 0.22)';
  ctx.shadowBlur = 30;
  ctx.shadowOffsetY = 16;

  if (category === 'Smartphones') {
    drawRoundRect(ctx, 275, 82, 250, 445, 42);
    ctx.fillStyle = '#1e293b';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#94a3b8';
    ctx.stroke();

    drawRoundRect(ctx, 288, 95, 224, 419, 34);
    ctx.fillStyle = wallpaper;
    ctx.fill();

    // Dynamic punch-hole / lenses
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    ctx.beginPath();
    ctx.arc(400, 118, 7, 0, Math.PI * 2);
    ctx.fillStyle = '#090d16';
    ctx.fill();

    // Decorative abstract waves on screen
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(400, 320, 72, 0.2, Math.PI * 1.4);
    ctx.stroke();
  } else if (category === 'Tablets') {
    drawRoundRect(ctx, 155, 122, 490, 355, 30);
    ctx.fillStyle = '#1e293b';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#94a3b8';
    ctx.stroke();

    drawRoundRect(ctx, 172, 139, 456, 321, 20);
    ctx.fillStyle = wallpaper;
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    ctx.beginPath();
    ctx.arc(400, 151, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#090d16';
    ctx.fill();
  } else if (category === 'Smart Watches') {
    drawRoundRect(ctx, 344, 68, 112, 475, 28);
    ctx.fillStyle = '#334155';
    ctx.fill();

    drawRoundRect(ctx, 292, 162, 216, 295, 62);
    ctx.fillStyle = '#1e293b';
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#cbd5e1';
    ctx.stroke();

    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    ctx.beginPath();
    ctx.arc(400, 310, 84, 0, Math.PI * 2);
    ctx.fillStyle = wallpaper;
    ctx.fill();

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(400, 310);
    ctx.lineTo(400, 255);
    ctx.moveTo(400, 310);
    ctx.lineTo(445, 310);
    ctx.stroke();
  } else if (category === 'Galaxy Buds') {
    drawRoundRect(ctx, 240, 175, 320, 255, 72);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#cbd5e1';
    ctx.stroke();

    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(243, 280);
    ctx.lineTo(557, 280);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(400, 245, 7, 0, Math.PI * 2);
    ctx.fillStyle = '#22c55e';
    ctx.fill();
  } else if (category === 'Samsung TVs' || category === 'Monitors') {
    drawRoundRect(ctx, 120, 104, 560, 320, 16);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#64748b';
    ctx.stroke();

    drawRoundRect(ctx, 134, 118, 532, 292, 10);
    ctx.fillStyle = wallpaper;
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    ctx.fillStyle = '#475569';
    ctx.fillRect(374, 424, 52, 58);
    drawRoundRect(ctx, 275, 478, 250, 14, 7);
    ctx.fillStyle = '#334155';
    ctx.fill();
  } else if (category === 'Refrigerators') {
    drawRoundRect(ctx, 245, 78, 310, 440, 22);
    ctx.fillStyle = '#f8fafc';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#94a3b8';
    ctx.stroke();

    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(400, 80);
    ctx.lineTo(400, 365);
    ctx.moveTo(247, 365);
    ctx.lineTo(553, 365);
    ctx.stroke();

    drawRoundRect(ctx, 424, 145, 96, 160, 12);
    ctx.fillStyle = wallpaper;
    ctx.fill();
  } else if (category === 'Washing Machines') {
    drawRoundRect(ctx, 235, 86, 330, 430, 24);
    ctx.fillStyle = '#f8fafc';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#94a3b8';
    ctx.stroke();

    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    drawRoundRect(ctx, 252, 104, 296, 62, 12);
    ctx.fillStyle = '#1e293b';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(400, 336, 114, 0, Math.PI * 2);
    ctx.fillStyle = '#cbd5e1';
    ctx.fill();
    ctx.lineWidth = 10;
    ctx.strokeStyle = '#334155';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(400, 336, 84, 0, Math.PI * 2);
    ctx.fillStyle = wallpaper;
    ctx.fill();
  } else if (category === 'Laptops') {
    drawRoundRect(ctx, 175, 112, 450, 288, 18);
    ctx.fillStyle = '#1e293b';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#94a3b8';
    ctx.stroke();

    drawRoundRect(ctx, 190, 127, 420, 258, 10);
    ctx.fillStyle = wallpaper;
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    ctx.beginPath();
    ctx.moveTo(120, 403);
    ctx.lineTo(680, 403);
    ctx.lineTo(650, 434);
    ctx.lineTo(150, 434);
    ctx.closePath();
    ctx.fillStyle = '#cbd5e1';
    ctx.fill();
  } else {
    drawRoundRect(ctx, 285, 122, 230, 350, 36);
    ctx.fillStyle = '#1e293b';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#94a3b8';
    ctx.stroke();

    drawRoundRect(ctx, 315, 178, 170, 220, 22);
    ctx.fillStyle = wallpaper;
    ctx.fill();
  }

  ctx.restore();

  const url = canvas.toDataURL('image/png');
  _visualCache.set(key, url);
  return url;
}

const RAW_PRODUCTS = [
  // ================= SMARTPHONES (10) =================
  { id: 'p-01', name: 'Samsung Galaxy S26 Ultra', category: 'Smartphones', brand: 'Samsung Galaxy', price: 1299, oldPrice: 1399, rating: 4.9, isNew: true, isFeatured: true, isBestSeller: true, accent: '#1428A0', description: 'Flagman Galaxy AI smartfoni, Titanium rom va ilg‘or 200MP kamera tizimi (Demo).', specs: ['6.9" Dynamic AMOLED 2X', 'Galaxy AI ProVisual', 'S Pen qo‘llab-quvvatlovi', '5000mAh batareya (Demo)'] },
  { id: 'p-02', name: 'Samsung Galaxy S26+', category: 'Smartphones', brand: 'Samsung Galaxy', price: 999, oldPrice: 1099, rating: 4.8, isNew: true, isFeatured: true, isBestSeller: false, accent: '#2563eb', description: 'Katta ekranli, yengil va kuchli Galaxy AI flagman smartfoni (Demo).', specs: ['6.7" QHD+ 120Hz', 'Galaxy AI Live Translate', '4900mAh batareya', 'IP68 himoya (Demo)'] },
  { id: 'p-03', name: 'Samsung Galaxy S26', category: 'Smartphones', brand: 'Samsung Galaxy', price: 799, oldPrice: null, rating: 4.7, isNew: true, isFeatured: false, isBestSeller: true, accent: '#0284c7', description: 'Ixcham o‘lchamli va kundalik tezlikka yo‘naltirilgan Galaxy smartfoni (Demo).', specs: ['6.2" FHD+ 120Hz', 'Galaxy AI Assist', 'Triple Camera', '4000mAh batareya (Demo)'] },
  { id: 'p-04', name: 'Samsung Galaxy Z Fold7', category: 'Smartphones', brand: 'Samsung Galaxy', price: 1899, oldPrice: 1999, rating: 4.9, isNew: true, isFeatured: true, isBestSeller: true, accent: '#1e3a8a', description: 'Planshet darajasidagi ichki ekranga ega buklanuvchi flagman (Demo).', specs: ['8.0" ichki + 6.5" tashqi', 'Multi-Window AI', 'Armor Aluminum', '4400mAh batareya (Demo)'] },
  { id: 'p-05', name: 'Samsung Galaxy Z Flip7', category: 'Smartphones', brand: 'Samsung Galaxy', price: 1099, oldPrice: 1199, rating: 4.8, isNew: true, isFeatured: true, isBestSeller: false, accent: '#7c3aed', description: 'FlexWindow tashqi ekraniga ega ixcham va uslubiy buklanuvchi smartfon (Demo).', specs: ['FlexWindow 4.0"', '6.7" ichki 120Hz', 'Hands-free FlexCam', 'Tezkor zaryad (Demo)'] },
  { id: 'p-06', name: 'Samsung Galaxy A56', category: 'Smartphones', brand: 'Samsung Galaxy', price: 499, oldPrice: 549, rating: 4.6, isNew: true, isFeatured: false, isBestSeller: true, accent: '#0ea5e9', description: 'Yuqori darajadagi displey va ishonchli kamera bilan o‘rta segment lideri (Demo).', specs: ['6.6" Super AMOLED 120Hz', 'OIS asosiy kamera', '5000mAh batareya', 'Knox xavfsizlik (Demo)'] },
  { id: 'p-07', name: 'Samsung Galaxy A36', category: 'Smartphones', brand: 'Samsung Galaxy', price: 379, oldPrice: null, rating: 4.5, isNew: true, isFeatured: false, isBestSeller: false, accent: '#0d9488', description: 'Kundalik vazifalar, video va ijtimoiy tarmoqlar uchun qulay Galaxy modeli (Demo).', specs: ['6.6" FHD+ AMOLED', '5G ulanish', '5000mAh batareya', '4x OS yangilanish (Demo)'] },
  { id: 'p-08', name: 'Samsung Galaxy S25 Ultra', category: 'Smartphones', brand: 'Samsung Galaxy', price: 1149, oldPrice: 1299, rating: 4.8, isNew: false, isFeatured: false, isBestSeller: true, accent: '#334155', description: 'Ajoyib narxda Titanium dizayn va S Pen imkoniyatlariga ega model (Demo).', specs: ['6.8" Dynamic AMOLED', 'S Pen ichki uyasi', '200MP sensor', '5000mAh batareya (Demo)'] },
  { id: 'p-09', name: 'Samsung Galaxy A26 5G', category: 'Smartphones', brand: 'Samsung Galaxy', price: 299, oldPrice: 329, rating: 4.4, isNew: false, isFeatured: false, isBestSeller: false, accent: '#2563eb', description: 'Barcha asosiy funksiyalar va uzoq avtonomlikka ega hamyonbop smartfon (Demo).', specs: ['6.5" AMOLED', '5G modem', '5000mAh batareya', '25W tezkor zaryad (Demo)'] },
  { id: 'p-10', name: 'Samsung Galaxy M56', category: 'Smartphones', brand: 'Samsung Galaxy', price: 349, oldPrice: null, rating: 4.5, isNew: false, isFeatured: false, isBestSeller: false, accent: '#1d4ed8', description: 'Katta batareya sig‘imi va uzoq muddatli ishlashga mo‘ljallangan model (Demo).', specs: ['6.7" sAMOLED+', '6000mAh batareya', '45W Super Fast', 'One UI (Demo)'] },

  // ================= TABLETS (4) =================
  { id: 'p-11', name: 'Galaxy Tab S11 Ultra', category: 'Tablets', brand: 'Samsung Galaxy', price: 1199, oldPrice: 1299, rating: 4.9, isNew: true, isFeatured: true, isBestSeller: false, accent: '#1428A0', description: '14.6 dyuymli ulkan displey va S Pen bilan ijodkorlar hamda mutaxassislar uchun (Demo).', specs: ['14.6" Dynamic AMOLED 2X', 'S Pen to‘plamda', 'DeX ish stoli rejimi', 'Quad Dolby Atmos (Demo)'] },
  { id: 'p-12', name: 'Galaxy Tab S11', category: 'Tablets', brand: 'Samsung Galaxy', price: 849, oldPrice: 899, rating: 4.7, isNew: true, isFeatured: false, isBestSeller: true, accent: '#2563eb', description: 'Yengil metall korpusli va Note Assist funksiyali universal planshet (Demo).', specs: ['11" AMOLED 120Hz', 'Galaxy AI Note Assist', 'S Pen qo‘llab-quvvatlash', 'Tezkor zaryad (Demo)'] },
  { id: 'p-13', name: 'Galaxy Tab S10 FE', category: 'Tablets', brand: 'Samsung Galaxy', price: 499, oldPrice: 549, rating: 4.6, isNew: false, isFeatured: false, isBestSeller: false, accent: '#0284c7', description: 'O‘qish, darslar va ko‘ngilochar kontent uchun qulay planshet (Demo).', specs: ['10.9" 90Hz LCD', 'S Pen mosligi', 'IP68 chang/suv himoya', 'Uzoq batareya (Demo)'] },
  { id: 'p-14', name: 'Galaxy Tab A9+ Wi-Fi', category: 'Tablets', brand: 'Samsung Galaxy', price: 219, oldPrice: 249, rating: 4.4, isNew: false, isBestSeller: false, accent: '#475569', description: 'Oilaviy foydalanish va filmlar uchun qulay narxdagi planshet (Demo).', specs: ['11" 90Hz displey', '4 dinamik', 'Multi-Active Window', 'Kengaytiriladigan xotira (Demo)'] },

  // ================= SMART WATCHES (4) =================
  { id: 'p-15', name: 'Galaxy Watch Ultra', category: 'Smart Watches', brand: 'Samsung Galaxy', price: 649, oldPrice: 699, rating: 4.9, isNew: true, isFeatured: true, isBestSeller: true, accent: '#ea580c', description: 'Ekstremal sharoitlar, tog‘ va sport uchun Titanium aqlli soat (Demo).', specs: ['Titanium korpus', '10ATM / MIL-STD-810H', 'Dual-frequency GPS', '100 soatgacha rejim (Demo)'] },
  { id: 'p-16', name: 'Galaxy Watch8', category: 'Smart Watches', brand: 'Samsung Galaxy', price: 329, oldPrice: 359, rating: 4.7, isNew: true, isFeatured: false, isBestSeller: true, accent: '#1428A0', description: 'Salomatlik, uyqu va kundalik faollikni kuzatuvchi zamonaviy soat (Demo).', specs: ['BioActive sensor', 'Energy Score AI', 'Sapphire Crystal', 'Tezkor zaryad (Demo)'] },
  { id: 'p-17', name: 'Galaxy Watch8 Classic', category: 'Smart Watches', brand: 'Samsung Galaxy', price: 429, oldPrice: null, rating: 4.8, isNew: true, isFeatured: false, isBestSeller: false, accent: '#1e293b', description: 'Klassik aylantiruvchi bezelli va nafis dizaynli aqlli soat (Demo).', specs: ['Rotating Bezel', 'Samsung Health', 'ECG & Heart Rate', 'Zanglamas po‘lat (Demo)'] },
  { id: 'p-18', name: 'Galaxy Fit3', category: 'Smart Watches', brand: 'Samsung Galaxy', price: 69, oldPrice: 79, rating: 4.6, isNew: false, isFeatured: false, isBestSeller: true, accent: '#0ea5e9', description: 'Yengil alyuminiy korpusli va 13 kungacha avtonom ishlaydigan fitnes-braslet (Demo).', specs: ['1.6" AMOLED ekran', '100+ mashq turi', '13 kungacha batareya', '5ATM suv himoyasi (Demo)'] },

  // ================= GALAXY BUDS (3) =================
  { id: 'p-19', name: 'Galaxy Buds3 Pro', category: 'Galaxy Buds', brand: 'Samsung Galaxy', price: 249, oldPrice: 279, rating: 4.9, isNew: true, isFeatured: true, isBestSeller: true, accent: '#2563eb', description: 'Blade Lights yoritgichli, 2-yo‘nalishli dinamikli va Adaptive ANC naushnik (Demo).', specs: ['Adaptive ANC + Siren Detect', '24-bit/96kHz Hi-Fi', '360 Audio', 'IP57 himoya (Demo)'] },
  { id: 'p-20', name: 'Galaxy Buds3', category: 'Galaxy Buds', brand: 'Samsung Galaxy', price: 179, oldPrice: null, rating: 4.7, isNew: true, isFeatured: false, isBestSeller: false, accent: '#0284c7', description: 'Qulay ochiq-ergonomik shakldagi va tiniq ovozli simsiz quloqchin (Demo).', specs: ['Galaxy AI Interpreter', 'Blade dizayn', 'Auto Switch', 'Uzoq ishlash vaqti (Demo)'] },
  { id: 'p-21', name: 'Galaxy Buds FE', category: 'Galaxy Buds', brand: 'Samsung Galaxy', price: 99, oldPrice: 119, rating: 4.6, isNew: false, isFeatured: false, isBestSeller: true, accent: '#334155', description: 'Kuchli bas va faol shovqin bostirishga ega hamyonbop Galaxy Buds (Demo).', specs: ['Active Noise Canceling', 'Wingtip qulay o‘tirish', '30 soatgacha quvvat', 'Touch boshqaruv (Demo)'] },

  // ================= SAMSUNG TVS (5) =================
  { id: 'p-22', name: 'Samsung Neo QLED 8K QN900', category: 'Samsung TVs', brand: 'Samsung Vision', price: 3499, oldPrice: 3999, rating: 4.9, isNew: true, isFeatured: true, isBestSeller: false, accent: '#1428A0', description: '8K AI Upscaling Pro va ultra-ingichka Infinity Air dizaynli flagman TV (Demo).', specs: ['8K Resolution', 'Quantum Matrix Pro', 'Dolby Atmos', 'SolarCell pult (Demo)'] },
  { id: 'p-23', name: 'Samsung Neo QLED 4K QN90', category: 'Samsung TVs', brand: 'Samsung Vision', price: 1599, oldPrice: 1799, rating: 4.8, isNew: true, isFeatured: false, isBestSeller: true, accent: '#2563eb', description: 'Yorqinlik, kontrast va 144Hz Motion Xcelerator o‘yin tezligi (Demo).', specs: ['4K Neo QLED', '144Hz Gaming', 'Object Tracking Sound', 'Tizen Smart TV (Demo)'] },
  { id: 'p-24', name: 'Samsung OLED S95D 65"', category: 'Samsung TVs', brand: 'Samsung Vision', price: 2199, oldPrice: 2499, rating: 4.9, isNew: true, isFeatured: true, isBestSeller: true, accent: '#0284c7', description: 'Glare-Free aks-aks ettirmaydigan qoplamali va chuqur qora rangli OLED TV (Demo).', specs: ['OLED Glare-Free', '4K 144Hz', 'NQ4 AI Gen2', 'Ultra Slim dizayn (Demo)'] },
  { id: 'p-25', name: 'Samsung The Frame 55"', category: 'Samsung TVs', brand: 'Samsung Vision', price: 1299, oldPrice: 1499, rating: 4.8, isNew: false, isFeatured: true, isBestSeller: false, accent: '#b45309', description: 'O‘chirilgan holatda san’at asariga aylanuvchi ramkali dizaynerlik TV (Demo).', specs: ['Art Mode galereya', 'Matte Display', 'Almashtiriladigan ramka', 'SmartThings Hub (Demo)'] },
  { id: 'p-26', name: 'Samsung Crystal UHD DU8000', category: 'Samsung TVs', brand: 'Samsung Vision', price: 649, oldPrice: 729, rating: 4.5, isNew: false, isFeatured: false, isBestSeller: false, accent: '#1d4ed8', description: 'Dynamic Crystal Color va AirSlim korpusli kundalik uy televizori (Demo).', specs: ['4K UHD Crystal', 'AirSlim dizayn', 'Gaming Hub', 'Q-Symphony (Demo)'] },

  // ================= MONITORS (5) =================
  { id: 'p-27', name: 'Samsung Odyssey OLED G9 49"', category: 'Monitors', brand: 'Samsung Odyssey', price: 1499, oldPrice: 1799, rating: 4.9, isNew: true, isFeatured: true, isBestSeller: true, accent: '#2563eb', description: '32:9 Dual QHD keng formatli, 240Hz va 0.03ms javob vaqtli geymer monitori (Demo).', specs: ['49" Dual QHD OLED', '240Hz / 0.03ms', '1800R egrilik', 'AMD FreeSync Premium (Demo)'] },
  { id: 'p-28', name: 'Samsung Odyssey Neo G8 32"', category: 'Monitors', brand: 'Samsung Odyssey', price: 999, oldPrice: 1199, rating: 4.8, isNew: false, isFeatured: false, isBestSeller: false, accent: '#0ea5e9', description: '4K Mini-LED va 240Hz yangilanish chastotasiga ega o‘yin monitori (Demo).', specs: ['32" 4K Mini-LED', '240Hz / 1ms', 'Quantum HDR 2000', 'CoreSync yoritish (Demo)'] },
  { id: 'p-29', name: 'Samsung Odyssey G5 27"', category: 'Monitors', brand: 'Samsung Odyssey', price: 299, oldPrice: 349, rating: 4.6, isNew: false, isBestSeller: true, accent: '#1428A0', description: 'WQHD aniqlik va 165Hz tezlikka ega hamyonbop e-sport monitori (Demo).', specs: ['27" WQHD 1000R', '165Hz / 1ms', 'HDR10', 'Eye Saver Mode (Demo)'] },
  { id: 'p-30', name: 'Samsung Smart Monitor M8 32"', category: 'Monitors', brand: 'Samsung Vision', price: 599, oldPrice: 699, rating: 4.7, isNew: false, isFeatured: false, isBestSeller: false, accent: '#ec4899', description: 'Kompyutersiz ham ishlash va filmlar ko‘rish imkonini beruvchi Smart Monitor (Demo).', specs: ['32" 4K UHD', 'SlimFit Camera', 'Workspace & Microsoft 365', 'USB-C 65W (Demo)'] },
  { id: 'p-31', name: 'Samsung ViewFinity S9 27" 5K', category: 'Monitors', brand: 'Samsung Vision', price: 1199, oldPrice: null, rating: 4.8, isNew: false, isBestSeller: false, accent: '#475569', description: 'Dizaynerlar va fotografiya mutaxassislari uchun 5K aniqlikdagi monitor (Demo).', specs: ['27" 5K (5120x2880)', '99% DCI-P3', 'Matte Display', 'Thunderbolt 4 (Demo)'] },

  // ================= REFRIGERATORS (5) =================
  { id: 'p-32', name: 'Bespoke AI Family Hub+ 4-Door', category: 'Refrigerators', brand: 'Samsung Bespoke', price: 2899, oldPrice: 3299, rating: 4.9, isNew: true, isFeatured: true, isBestSeller: false, accent: '#1428A0', description: 'Katta sensorli ekran, AI Vision Inside va aqlli oshxona boshqaruv markazi (Demo).', specs: ['32" Family Hub ekran', 'AI Energy Mode', 'Twin Cooling Plus', 'Beverage Center (Demo)'] },
  { id: 'p-33', name: 'Bespoke Side-by-Side 634L', category: 'Refrigerators', brand: 'Samsung Bespoke', price: 1599, oldPrice: 1799, rating: 4.7, isNew: false, isBestSeller: true, accent: '#64748b', description: 'Zamonaviy tekis eshikli va SpaceMax ichki hajmli muzlatkich (Demo).', specs: ['634L hajm', 'Digital Inverter', 'All-Around Cooling', 'Wi-Fi SmartThings (Demo)'] },
  { id: 'p-34', name: 'Bespoke Bottom Mount 390L', category: 'Refrigerators', brand: 'Samsung Bespoke', price: 949, oldPrice: 1049, rating: 4.6, isNew: true, isBestSeller: false, accent: '#0284c7', description: 'Shaxsiy rang tanlash mumkin bo‘lgan ixcham va jim muzlatkich (Demo).', specs: ['390L hajm', 'Optimal Fresh+', 'No Frost', '20 yil kompressor kafolati (Demo)'] },
  { id: 'p-35', name: 'Samsung Twin Cooling Top Freezer', category: 'Refrigerators', brand: 'Samsung Bespoke', price: 699, oldPrice: null, rating: 4.5, isNew: false, isBestSeller: false, accent: '#2563eb', description: 'Hidlarni aralashtirmaydigan ikki konturli sovutish tizimi (Demo).', specs: ['Twin Cooling Plus', 'Power Cool', 'Energy Efficient', 'LED yoritish (Demo)'] },
  { id: 'p-36', name: 'Bespoke Cube Beverage Center', category: 'Refrigerators', brand: 'Samsung Bespoke', price: 449, oldPrice: 499, rating: 4.7, isNew: false, isBestSeller: false, accent: '#0d9488', description: 'Ish kabineti yoki yotoqxona uchun ixcham aqlli sovutkich (Demo).', specs: ['42L ixcham hajm', 'SmartThings nazorat', 'Ultra-quiet ish', 'Zamonaviy fasad (Demo)'] },

  // ================= WASHING MACHINES (5) =================
  { id: 'p-37', name: 'Bespoke AI Laundry Combo', category: 'Washing Machines', brand: 'Samsung Bespoke', price: 2199, oldPrice: 2499, rating: 4.9, isNew: true, isFeatured: true, isBestSeller: true, accent: '#1428A0', description: 'Kir yuvish va quritishni bitta siklda bajaruvchi aqlli majmua (Demo).', specs: ['AI Wash & Dry', 'Heat Pump quritish', 'AI Ecobubble', '7" LCD boshqaruv (Demo)'] },
  { id: 'p-38', name: 'Samsung Bespoke AI Ecobubble 11kg', category: 'Washing Machines', brand: 'Samsung Bespoke', price: 899, oldPrice: 999, rating: 4.8, isNew: true, isBestSeller: true, accent: '#2563eb', description: 'Past haroratda ham chuqur tozalovchi ko‘pikli yuvish texnologiyasi (Demo).', specs: ['11kg yuklama', 'AI Ecobubble', 'Hygiene Steam', 'SmartThings Energy (Demo)'] },
  { id: 'p-39', name: 'Samsung Front Load AddWash 9kg', category: 'Washing Machines', brand: 'Samsung Bespoke', price: 679, oldPrice: 749, rating: 4.6, isNew: false, isBestSeller: false, accent: '#0284c7', description: 'Yuvish jarayonida unutilgan kiyimlarni qo‘shish imkoniyatli mashina (Demo).', specs: ['9kg yuklama', '1400 rpm', 'EcoBubble', 'Digital Inverter (Demo)'] },
  { id: 'p-40', name: 'Samsung Top Load Wobble 10kg', category: 'Washing Machines', brand: 'Samsung Bespoke', price: 479, oldPrice: null, rating: 4.5, isNew: false, isBestSeller: false, accent: '#475569', description: 'Matolarni chalkashtirmay yumshoq yuvuvchi vertikal kir yuvish mashinasi (Demo).', specs: ['10kg yuklama', 'Wobble texnologiya', 'Magic Filter', 'Soft Close qopqoq (Demo)'] },
  { id: 'p-41', name: 'Bespoke AirDresser Grand', category: 'Washing Machines', brand: 'Samsung Bespoke', price: 1499, oldPrice: 1699, rating: 4.8, isNew: false, isBestSeller: false, accent: '#1e3a8a', description: 'Kostyum, palto va nozik kiyimlarni bug‘ va havo oqimi bilan yangilovchi shkaf (Demo).', specs: ['JetSteam tozalash', 'Dual Airwash', 'Dehumidification', 'SmartThings (Demo)'] },

  // ================= LAPTOPS (5) =================
  { id: 'p-42', name: 'Samsung Galaxy Book5 Pro 16"', category: 'Laptops', brand: 'Samsung Galaxy', price: 1449, oldPrice: 1599, rating: 4.9, isNew: true, isFeatured: true, isBestSeller: true, accent: '#1428A0', description: '3K AMOLED sensorli ekran va yuqori avtonomlikka ega ultra-noutbuk (Demo).', specs: ['16" 3K AMOLED 120Hz', 'AI Copilot & Galaxy AI', '1.56kg yengil korpus', 'Thunderbolt 4 (Demo)'] },
  { id: 'p-43', name: 'Samsung Galaxy Book5 Ultra', category: 'Laptops', brand: 'Samsung Galaxy', price: 2299, oldPrice: 2499, rating: 4.9, isNew: true, isFeatured: false, isBestSeller: false, accent: '#1e293b', description: 'Video montaj, 3D va og‘ir loyihalar uchun kuchli Galaxy noutbuki (Demo).', specs: ['16" Dynamic AMOLED 2X', 'Dedicated GPU (Demo)', 'Quad Speakers', 'Tezkor SSD (Demo)'] },
  { id: 'p-44', name: 'Samsung Galaxy Book5 360', category: 'Laptops', brand: 'Samsung Galaxy', price: 1299, oldPrice: 1399, rating: 4.7, isNew: false, isBestSeller: false, accent: '#2563eb', description: '360 daraja ochiluvchi transformator noutbuk va S Pen qo‘llab-quvvatlovi (Demo).', specs: ['360° Touch AMOLED', 'S Pen mosligi', 'Multi Control', 'Yengil dizayn (Demo)'] },
  { id: 'p-45', name: 'Samsung Galaxy Book4 Edge 15"', category: 'Laptops', brand: 'Samsung Galaxy', price: 1049, oldPrice: 1199, rating: 4.6, isNew: false, isBestSeller: true, accent: '#0284c7', description: 'AI funksiyalariga optimallashtirilgan va uzoq vaqt ishlovchi noutbuk (Demo).', specs: ['15.6" FHD AMOLED', 'NPU AI Engine', 'Wi-Fi 7', 'Keng klaviatura (Demo)'] },
  { id: 'p-46', name: 'Samsung Galaxy Book4 Go', category: 'Laptops', brand: 'Samsung Galaxy', price: 549, oldPrice: 599, rating: 4.4, isNew: false, isBestSeller: false, accent: '#64748b', description: 'Talabalar va ofis ishlari uchun ixcham, jim va qulay noutbuk (Demo).', specs: ['14" FHD IPS', 'MIL-STD-810H', 'USB-C zaryad', 'Galaxy Connected (Demo)'] },

  // ================= ACCESSORIES (6) =================
  { id: 'p-47', name: 'Samsung 45W Super Fast Charger 2.0', category: 'Accessories', brand: 'Samsung Galaxy', price: 49, oldPrice: 59, rating: 4.8, isNew: false, isBestSeller: true, accent: '#1428A0', description: 'Galaxy smartfon va planshetlarini tezkor quvvatlantiruvchi adapter (Demo).', specs: ['45W PD 3.0 PPS', 'USB-C kabel bilan', 'Kam kutish sarfi', 'Himoya tizimi (Demo)'] },
  { id: 'p-48', name: 'Wireless Charger Trio', category: 'Accessories', brand: 'Samsung Galaxy', price: 89, oldPrice: 99, rating: 4.7, isNew: false, isBestSeller: false, accent: '#2563eb', description: 'Bir vaqtning o‘zida 3 ta qurilmani simsiz quvvatlantiruvchi stansiya (Demo).', specs: ['3-in-1 Wireless', 'Galaxy Watch + Buds + Phone', 'LED indikator', 'Qi mosligi (Demo)'] },
  { id: 'p-49', name: 'Galaxy S26 Ultra Kindsuit Case', category: 'Accessories', brand: 'Samsung Galaxy', price: 59, oldPrice: null, rating: 4.6, isNew: true, isBestSeller: false, accent: '#78350f', description: 'Yumshoq qoplamali va smartfonni tirnalishlardan asrovchi original g‘ilof (Demo).', specs: ['S26 Ultra uchun', 'Ichki yumshoq astar', 'Aniq tugma kesimlari', 'Premium tekstura (Demo)'] },
  { id: 'p-50', name: 'S Pen Pro Edition', category: 'Accessories', brand: 'Samsung Galaxy', price: 99, oldPrice: 119, rating: 4.8, isNew: false, isBestSeller: false, accent: '#1e293b', description: 'Planshet va smartfonlar o‘rtasida almashinuvchi aqlli stilus (Demo).', specs: ['4096 bosim darajasi', 'Air Actions', 'USB-C zaryad', 'Nozik uch (Demo)'] },
  { id: 'p-51', name: 'SmartTag2 (4-Pack)', category: 'Accessories', brand: 'Samsung Galaxy', price: 89, oldPrice: 99, rating: 4.8, isNew: false, isBestSeller: true, accent: '#0284c7', description: 'Kalit, sumka yoki bagajni SmartThings Find orqali topish uchun 4 talik to‘plam (Demo).', specs: ['4 dona SmartTag2', 'IP67 suv/chang himoya', 'Compass View', 'Uzoq batareya (Demo)'] },
  { id: 'p-52', name: 'Samsung Portable SSD T9 2TB', category: 'Accessories', brand: 'Samsung Galaxy', price: 189, oldPrice: 219, rating: 4.9, isNew: true, isBestSeller: false, accent: '#1428A0', description: '2000MB/s gacha o‘qish tezligiga ega ixcham va mustahkam tashqi SSD (Demo).', specs: ['2TB sig‘im', 'USB 3.2 Gen 2x2', 'USB-C & USB-A kabellar', '256-bit AES shifrlash (Demo)'] }
];

const PRODUCTS = RAW_PRODUCTS.map((item, index) => {
  const discountPercent = item.oldPrice && item.oldPrice > item.price
    ? Math.round(((item.oldPrice - item.price) / item.oldPrice) * 100)
    : 0;

  const custom = LOCAL_IMAGES[item.id] || LOCAL_CATEGORY_IMAGES[item.category];
  const img0 = custom || buildDeviceImage(item.category, item.accent, 0);
  const img1 = custom || buildDeviceImage(item.category, '#1428A0', 1);
  const img2 = custom || buildDeviceImage(item.category, '#0f172a', 2);

  const storageOptions = item.category === 'Smartphones'
    ? ['256GB', '512GB', '1TB']
    : item.category === 'Tablets' || item.category === 'Laptops'
      ? ['256GB / 16GB RAM', '512GB / 16GB RAM', '1TB / 32GB RAM']
      : ['Standart komplektatsiya (Demo)'];

  return {
    ...item,
    popularityScore: Math.round(item.rating * 1000) - index * 7,
    discountPercent,
    image: img0,
    gallery: [img0, img1, img2],
    colors: ['Titanium Gray', 'Phantom Black', 'Samsung Blue', 'Silver Shadow'],
    storageOptions
  };
});

function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id) || null;
}

function formatPrice(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(amount);
}