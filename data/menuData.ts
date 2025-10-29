import { MenuItem, Restaurant } from '@/types/menu';

export const restaurantInfo: Restaurant = {
  name: 'ร้านอาหารบ้านสวน',
  nameEn: 'Baan Suan Restaurant',
  description: 'ร้านอาหารไทยต้นตำรับ รสชาติเข้มข้น บรรยากาศอบอุ่น',
  contact: {
    phone: '02-123-4567',
    email: 'info@baansuan.com',
    address: '123 ถนนสุขุมวิท กรุงเทพฯ 10110'
  }
};

export const menuItems: MenuItem[] = [
  // Appetizers
  {
    id: 'app-001',
    name: 'ปอเปี๊ยะทอด',
    nameEn: 'Spring Rolls',
    description: 'ปอเปี๊ยะทอดกรอบ ไส้ผักและเนื้อสับ เสิร์ฟพร้อมซอสพริก',
    descriptionEn: 'Crispy spring rolls filled with vegetables and minced pork',
    price: 120,
    image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=400&h=300&fit=crop',
    category: 'appetizer',
    isRecommended: true,
    isVegetarian: false
  },
  {
    id: 'app-002',
    name: 'ทอดมันปลา',
    nameEn: 'Fish Cakes',
    description: 'ทอดมันปลากรายเนื้อแน่น หอมเครื่องแกง เสิร์ฟพร้อมน้ำจิ้มแตงกวา',
    descriptionEn: 'Deep-fried fish cakes served with cucumber relish',
    price: 150,
    image: 'https://images.unsplash.com/photo-1626804475297-41608ea09aeb?w=400&h=300&fit=crop',
    category: 'appetizer',
    isRecommended: true,
    isSpicy: true,
    spicyLevel: 1
  },
  {
    id: 'app-003',
    name: 'ลาบไก่',
    nameEn: 'Larb Gai',
    description: 'ไก่สับผัดพริกป่น เปรี้ยว เผ็ด เค็ม จัดจ้าน',
    descriptionEn: 'Spicy minced chicken salad with herbs',
    price: 140,
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&h=300&fit=crop',
    category: 'appetizer',
    isSpicy: true,
    spicyLevel: 3
  },

  // Soups
  {
    id: 'soup-001',
    name: 'ต้มยำกุ้ง',
    nameEn: 'Tom Yum Goong',
    description: 'ต้มยำกุ้งน้ำใส รสจัดจ้าน หอมสมุนไพรไทย',
    descriptionEn: 'Spicy and sour soup with prawns',
    price: 220,
    image: 'https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=400&h=300&fit=crop',
    category: 'soup',
    isRecommended: true,
    isSpicy: true,
    spicyLevel: 2
  },
  {
    id: 'soup-002',
    name: 'ต้มข่าไก่',
    nameEn: 'Tom Kha Gai',
    description: 'ต้มข่าไก่กะทิ รสหวานมัน หอมข่าและตะไคร้',
    descriptionEn: 'Chicken in coconut milk soup with galangal',
    price: 180,
    image: 'https://images.unsplash.com/photo-1569562211093-4ed0d0758f12?w=400&h=300&fit=crop',
    category: 'soup',
    isSpicy: true,
    spicyLevel: 1
  },

  // Main Courses
  {
    id: 'main-001',
    name: 'ผัดไทย',
    nameEn: 'Pad Thai',
    description: 'ผัดไทยกุ้งสด เส้นเหนียวนุ่ม รสชาติกลมกล่อม',
    descriptionEn: 'Stir-fried rice noodles with prawns',
    price: 180,
    image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400&h=300&fit=crop',
    category: 'main-course',
    isRecommended: true
  },
  {
    id: 'main-002',
    name: 'ผัดกะเพราหมูสับ',
    nameEn: 'Pad Krapow Moo',
    description: 'หมูสับผัดกะเพรา ใบกะเพราสด ไข่ดาวกรอบ',
    descriptionEn: 'Stir-fried minced pork with holy basil and fried egg',
    price: 120,
    image: 'https://images.unsplash.com/photo-1562565652-a0d8f0c59eb4?w=400&h=300&fit=crop',
    category: 'main-course',
    isRecommended: true,
    isSpicy: true,
    spicyLevel: 2
  },
  {
    id: 'main-003',
    name: 'แกงเขียวหวานไก่',
    nameEn: 'Green Curry Chicken',
    description: 'แกงเขียวหวานไก่ กะทิเข้มข้น พริกเผ็ดร้อน',
    descriptionEn: 'Green curry with chicken and vegetables',
    price: 160,
    image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400&h=300&fit=crop',
    category: 'main-course',
    isSpicy: true,
    spicyLevel: 3
  },
  {
    id: 'main-004',
    name: 'ผัดซีอิ๊วเส้นใหญ่',
    nameEn: 'Pad See Ew',
    description: 'เส้นใหญ่ผัดซีอิ๊ว หอมจากไฟฟืน ผักคะน้าสด',
    descriptionEn: 'Stir-fried wide rice noodles with soy sauce',
    price: 140,
    image: 'https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?w=400&h=300&fit=crop',
    category: 'main-course'
  },
  {
    id: 'main-005',
    name: 'ปลากะพงทอดน้ำปลา',
    nameEn: 'Deep-fried Sea Bass',
    description: 'ปลากะพงทอดกรอบ ราดน้ำปลา พร้อมมะม่วงสด',
    descriptionEn: 'Crispy sea bass with fish sauce and mango salad',
    price: 350,
    image: 'https://images.unsplash.com/photo-1534604973900-c43ab4c2e0ab?w=400&h=300&fit=crop',
    category: 'main-course',
    isRecommended: true
  },
  {
    id: 'main-006',
    name: 'ข้าวผัดปู',
    nameEn: 'Crab Fried Rice',
    description: 'ข้าวผัดเนื้อปูแท้ หอมเนย ข้าวฟู',
    descriptionEn: 'Fried rice with real crab meat',
    price: 200,
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop',
    category: 'main-course'
  },

  // Desserts
  {
    id: 'dessert-001',
    name: 'ข้าวเหนียวมะม่วง',
    nameEn: 'Mango Sticky Rice',
    description: 'ข้าวเหนียวหวาน มะม่วงสุก กะทิหอมมัน',
    descriptionEn: 'Sweet sticky rice with ripe mango and coconut cream',
    price: 100,
    image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=400&h=300&fit=crop',
    category: 'dessert',
    isRecommended: true,
    isVegetarian: true
  },
  {
    id: 'dessert-002',
    name: 'ทับทิมกรอบ',
    nameEn: 'Tub Tim Grob',
    description: 'ทับทิมกรอบ น้ำแข็งใส เย็นฉ่ำ',
    descriptionEn: 'Water chestnuts in coconut milk with crushed ice',
    price: 80,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop',
    category: 'dessert',
    isVegetarian: true
  },

  // Beverages
  {
    id: 'bev-001',
    name: 'น้ำมะพร้าวสด',
    nameEn: 'Fresh Coconut Water',
    description: 'น้ำมะพร้าวสด หวานธรรมชาติ เย็นชื่นใจ',
    descriptionEn: 'Fresh young coconut water',
    price: 60,
    image: 'https://images.unsplash.com/photo-1558642084-fd07fae5282e?w=400&h=300&fit=crop',
    category: 'beverage',
    isVegetarian: true
  },
  {
    id: 'bev-002',
    name: 'ชาเย็น',
    nameEn: 'Thai Iced Tea',
    description: 'ชาเย็นไทย หวานมัน สีสวย',
    descriptionEn: 'Thai tea with milk and sugar',
    price: 50,
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=300&fit=crop',
    category: 'beverage',
    isRecommended: true,
    isVegetarian: true
  },
  {
    id: 'bev-003',
    name: 'น้ำมะนาว',
    nameEn: 'Lime Juice',
    description: 'น้ำมะนาวสด เปรี้ยวซ่า ชื่นใจ',
    descriptionEn: 'Fresh lime juice',
    price: 45,
    image: 'https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=400&h=300&fit=crop',
    category: 'beverage',
    isVegetarian: true
  }
];
