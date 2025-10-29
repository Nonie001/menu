# 📖 Digital Menu Book - หนังสือเมนูดิจิทัล

เว็บแอปพลิเคชันหนังสือเมนูอาหารแบบพลิกหน้าได้จริง ใช้ react-pageflip library พร้อมโทนสีมืดหรูหรา สำหรับร้านอาหารที่ต้องการเมนูดิจิทัลแบบมืออาชีพ

## ✨ Features

-  **Real Page Flipping** - พลิกหน้าได้จริงเหมือนหนังสือ (ใช้ react-pageflip)
- 🎨 **Dark Theme** - โทนสีดำ เทา ทอง ดูหรูหราและทันสมัย
- 📄 **Multi-Item Pages** - แสดงหลายเมนูในหน้าเดียว (4 เมนู/หน้า)
- � **Beautiful Fonts** - ใช้ฟอนต์ Prompt (ไทย) + Playfair Display (อังกฤษ)
- ⭐ **Rich Icons** - Icons จาก Lucide React (Star, Flame, Leaf, etc.)
- 📱 **Touch Friendly** - รองรับการปัดบนมือถือ
- 🎯 **Professional Layout** - จัดวางแบบมืออาชีพ มี decorations สวยงาม

## 🏗️ โครงสร้างโปรเจค

```
menu/
├── app/                           # Next.js App Router
│   ├── globals.css               # Styles หลัก + flipbook animations
│   ├── layout.tsx                # Layout หลัก (ตั้งค่าฟอนต์ Prompt + Playfair)
│   └── page.tsx                  # หน้าแรก (Header + FlipBook)
│
├── components/                    # React Components
│   ├── FlipBookDark.tsx          # Component หลักสำหรับหนังสือพลิกหน้า
│   └── MenuBookPage.tsx          # Component แสดงแต่ละหน้า (Cover/Menu/Back)
│
├── data/                          # ข้อมูล
│   └── menuData.ts               # ข้อมูลเมนูอาหาร 16 รายการ + ข้อมูลร้าน
│
├── types/                         # TypeScript Type Definitions
│   └── menu.ts                   # Interface: MenuItem, MenuCategory, Restaurant
│
├── public/                        # Static Files
│   └── images/                   # (สำหรับรูปภาพเพิ่มเติม)
│
├── next.config.ts                 # Next.js config (remote images)
├── package.json                   # Dependencies
├── tsconfig.json                  # TypeScript config
└── README.md                      # เอกสารนี้
```

## � คำอธิบายไฟล์สำคัญ

### 1️⃣ **app/layout.tsx**
- ตั้งค่า HTML root และ body
- โหลดฟอนต์ **Prompt** (300-700) และ **Playfair Display**
- ตั้งค่า metadata (title, description)

### 2️⃣ **app/page.tsx**
- หน้าแรกของเว็บ
- แสดง Header พร้อม stats (จำนวนเมนู, เมนูแนะนำ, หมวดหมู่)
- เรียกใช้ FlipBookDark component

### 3️⃣ **components/FlipBookDark.tsx**
- Component หลักที่ใช้ `react-pageflip` library
- แบ่งเมนูเป็นหน้าๆ (4 เมนู/หน้า)
- จัดกลุ่มตามหมวดหมู่
- มีปุ่มควบคุม (ย้อนกลับ/ถัดไป) และแสดงหมายเลขหน้า

### 4️⃣ **components/MenuBookPage.tsx**
- แสดงแต่ละหน้าของหนังสือ
- 3 แบบ: **Cover Page** (หน้าปก), **Menu Page** (หน้าเมนู), **Back Cover** (หน้าปกหลัง)
- แสดงเมนู 4 รายการต่อหน้า พร้อมรูป ราคา คำอธิบาย และ icons

### 5️⃣ **data/menuData.ts**
- ข้อมูลเมนูอาหาร 16 รายการ
- ข้อมูลร้าน (ชื่อ, เบอร์, email, ที่อยู่)
- ใช้รูปจาก Unsplash

### 6️⃣ **types/menu.ts**
- กำหนด TypeScript interfaces
- `MenuItem` - โครงสร้างข้อมูลเมนู
- `MenuCategory` - ประเภทหมวดหมู่
- `Restaurant` - ข้อมูลร้าน

### 7️⃣ **app/globals.css**
- CSS global styles
- Custom scrollbar (gradient orange)
- Animations (fadeIn, slideIn, pulse)
- Flipbook styles
- Line clamp utility

### 8️⃣ **next.config.ts**
- อนุญาต remote images จาก Unsplash
- อนุญาต remote images จาก placehold.co

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm, yarn, หรือ pnpm

### Installation

```bash
# 1. ติดตั้ง dependencies
npm install

# 2. รัน development server
npm run dev

# 3. เปิดเบราว์เซอร์
http://localhost:3000
```

## 📝 วิธีใช้งาน

### 1. เพิ่ม/แก้ไขเมนูอาหาร

ไปที่ `data/menuData.ts` → แก้ไขใน array `menuItems`:

```typescript
{
  id: 'unique-id',
  name: 'ชื่อเมนูภาษาไทย',
  nameEn: 'Menu Name in English',
  description: 'คำอธิบายเมนู',
  descriptionEn: 'Menu description',
  price: 150,
  image: 'https://images.unsplash.com/...',
  category: 'main-course',  // appetizer, soup, main-course, dessert, beverage
  isRecommended: true,       // แสดง ⭐
  isSpicy: true,            // แสดง 🔥
  spicyLevel: 2,            // 1-3
  isVegetarian: false       // แสดง 🌿
}
```

### 2. แก้ไขข้อมูลร้าน

ไปที่ `data/menuData.ts` → แก้ไข `restaurantInfo`:

```typescript
export const restaurantInfo: Restaurant = {
  name: 'ชื่อร้านของคุณ',
  nameEn: 'Your Restaurant Name',
  description: 'คำอธิบายร้าน',
  contact: {
    phone: '02-xxx-xxxx',
    email: 'info@restaurant.com',
    address: 'ที่อยู่ร้าน'
  }
};
```

### 3. เปลี่ยนสีธีม

ไปที่ `components/MenuBookPage.tsx` หรือ `app/globals.css`:
- `amber-400` → เปลี่ยนเป็นสีอื่น
- `zinc-900` → เปลี่ยนสีพื้นหลัง

## 🎨 Color Palette

- Primary: Orange/Red gradient (`from-orange-600 to-pink-500`)
- Background: Amber/Orange tones (`from-amber-50 to-orange-50`)
- Accent: Orange-600 (`#f97316`)

## 📱 QR Code Integration

สร้าง QR Code ที่ชี้ไปยัง URL ของเว็บแอปของคุณ:
- ใช้เครื่องมือเช่น [QR Code Generator](https://www.qr-code-generator.com/)
- URL: `https://your-domain.com`

## 🔧 Tech Stack

| Technology | Purpose |
|------------|---------|
| **Next.js 15+** | React Framework (App Router) |
| **TypeScript** | Type Safety |
| **Tailwind CSS** | Styling |
| **react-pageflip** | หนังสือพลิกหน้า (HTMLFlipBook) |
| **lucide-react** | Icons (Star, Flame, Leaf, UtensilsCrossed) |
| **Google Fonts** | Prompt (ไทย) + Playfair Display (EN) |
| **Next/Image** | Image Optimization |
| **Unsplash** | รูปภาพเมนูตัวอย่าง |

## 📦 Build & Deploy

### Build สำหรับ Production

```bash
npm run build
npm start
```

### Deploy ไปยัง Vercel

```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Deploy
vercel
```

หรือ push ไปยัง GitHub แล้ว import ใน [Vercel Dashboard](https://vercel.com)

---

## 📊 สรุปจำนวนไฟล์

```
📁 ไฟล์ที่ใช้งาน:
  ✅ app/layout.tsx        - Layout + Fonts
  ✅ app/page.tsx          - Main Page
  ✅ app/globals.css       - Global Styles
  ✅ components/FlipBookDark.tsx     - FlipBook Component
  ✅ components/MenuBookPage.tsx     - Page Component
  ✅ data/menuData.ts      - Menu Data (16 items)
  ✅ types/menu.ts         - TypeScript Types
  ✅ next.config.ts        - Next.js Config
  ✅ package.json          - Dependencies
  ✅ tsconfig.json         - TypeScript Config

📦 Dependencies หลัก:
  - next (16.0.1)
  - react (19+)
  - react-pageflip (เพิ่งติดตั้ง)
  - lucide-react (เพิ่งติดตั้ง)
  - tailwindcss
  - typescript
```

---

## 💡 Tips & Tricks

### เปลี่ยนจำนวนเมนูต่อหน้า
ไปที่ `components/FlipBookDark.tsx` บรรทัด ~50:
```typescript
const ITEMS_PER_PAGE = 4;  // เปลี่ยนเป็น 3, 5, 6 ได้
```

### เปลี่ยนขนาดหนังสือ
ไปที่ `components/FlipBookDark.tsx` → function `getPageSize()`:
```typescript
return { width: 400, height: 600 };  // ปรับขนาดตามต้องการ
```

### เพิ่มหมวดหมู่ใหม่
1. แก้ `types/menu.ts` → เพิ่มใน `MenuCategory`
2. แก้ `components/FlipBookDark.tsx` → เพิ่มใน `categoryOrder`
3. แก้ `getCategoryTitle()` เพิ่มชื่อหมวดหมู่

---

## 📄 License

MIT License - ใช้งานได้ฟรี

---

**Made with 🖤 for Thai Restaurants**
