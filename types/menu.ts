export interface MenuItem {
  id: string;
  name: string;
  nameEn?: string;
  description: string;
  descriptionEn?: string;
  price: number;
  image: string;
  category: MenuCategory;
  isRecommended?: boolean;
  isSpicy?: boolean;
  isVegetarian?: boolean;
  spicyLevel?: 1 | 2 | 3;
}

export type MenuCategory = 
  | 'appetizer'
  | 'soup'
  | 'main-course'
  | 'dessert'
  | 'beverage'
  | 'special';

export interface MenuPage {
  id: number;
  type: 'cover' | 'menu' | 'back';
  items?: MenuItem[];
  title?: string;
  subtitle?: string;
}

export interface Restaurant {
  name: string;
  nameEn?: string;
  logo?: string;
  description?: string;
  contact?: {
    phone?: string;
    email?: string;
    address?: string;
  };
}
