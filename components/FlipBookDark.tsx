'use client';

import React, { useRef } from 'react';
import HTMLFlipBook from 'react-pageflip';
import MenuBookPage from './MenuBookPage';
import { MenuItem, MenuCategory } from '@/types/menu';


interface FlipBookDarkProps {
  menuItems: MenuItem[];
  restaurantName: string;
}

const FlipBookDark: React.FC<FlipBookDarkProps> = ({ menuItems, restaurantName }) => {
  const bookRef = useRef<any>(null);

  // Group items by category
  const groupedItems = menuItems.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<MenuCategory, MenuItem[]>);

  const categoryOrder: MenuCategory[] = [
    'appetizer',
    'soup',
    'main-course',
    'dessert',
    'beverage',
    'special'
  ];

  const getCategoryTitle = (category: MenuCategory): string => {
    const titles: Record<MenuCategory, string> = {
      'appetizer': 'Appetizers · เครื่องเคียง',
      'soup': 'Soups · ซุปและแกง',
      'main-course': 'Main Courses · จานหลัก',
      'dessert': 'Desserts · ของหวาน',
      'beverage': 'Beverages · เครื่องดื่ม',
      'special': 'Chef Special · พิเศษจากเชฟ'
    };
    return titles[category];
  };

  // Split items into pages (4 items per page for optimal display)
  const pages: Array<{ items: MenuItem[]; categoryTitle?: string; startIndex: number }> = [];
  const ITEMS_PER_PAGE = 4; // ปรับเป็น 4 รายการต่อหน้า

  let globalItemIndex = 0; // ตัวนับรายการทั้งหมด

  categoryOrder.forEach(category => {
    const items = groupedItems[category];
    if (!items || items.length === 0) return;

    const categoryTitle = getCategoryTitle(category);
    for (let i = 0; i < items.length; i += ITEMS_PER_PAGE) {
      const pageItems = items.slice(i, i + ITEMS_PER_PAGE);
      pages.push({
        items: pageItems,
        categoryTitle: categoryTitle, // แสดงหัวข้อทุกหน้า
        startIndex: globalItemIndex
      });
      globalItemIndex += pageItems.length;
    }
  });



  // Maximum Possible Size - ขนาดใหญ่สุดที่เป็นไปได้
  const getPageSize = () => {
    if (typeof window !== 'undefined') {
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      // ใช้อัตราส่วน 3:4.2 (width:height) สูงขึ้นนิดหนึ่ง
      const aspectRatio = 3 / 4.2; // 0.714 - สูงขึ้นเล็กน้อย
      
      if (width < 640) {
        // Mobile: เต็มที่สุดที่ทำได้
        const baseWidth = Math.min(width * 0.85, 650);
        return { 
          width: baseWidth, 
          height: baseWidth / aspectRatio 
        };
      } else if (width < 1024) {
        // Tablet: เกือบเต็มจอ
        const baseWidth = Math.min(width * 0.80, 750);
        return { 
          width: baseWidth, 
          height: baseWidth / aspectRatio 
        };
      } else if (width < 1440) {
        // Desktop: เต็มจอเกือบหมด
        const baseWidth = Math.min(width * 0.70, 900);
        return { 
          width: baseWidth, 
          height: baseWidth / aspectRatio 
        };
      } else {
        // Large Desktop: เต็มจอสุดๆ
        const baseWidth = Math.min(width * 0.65, 1000);
        return { 
          width: baseWidth, 
          height: baseWidth / aspectRatio 
        };
      }
    }
    return { width: 800, height: 1120 };
  };

  const pageSize = getPageSize();

  return (
    <div className="w-full h-full flex items-center justify-center overflow-hidden">
      {/* Luxury FlipBook Container */}
      <div className="relative">
        {/* Premium Ambient Lighting */}
        <div className="absolute -inset-20 bg-gradient-radial from-amber-500/10 via-orange-500/5 to-transparent blur-3xl" />
        <div className="absolute -inset-10 bg-gradient-radial from-yellow-400/8 via-transparent to-transparent blur-2xl" />
        
        {/* Main Book Shadow */}
        <div className="absolute inset-0 bg-black/60 blur-2xl transform translate-y-4 scale-105" />
        
        {/* Premium FlipBook */}
        <div className="relative z-20 flipbook-container">
          <HTMLFlipBook
            ref={bookRef}
            width={pageSize.width}
            height={pageSize.height}
            size="fixed"
            minWidth={450}
            maxWidth={1000}
            minHeight={550}
            maxHeight={1400}
            maxShadowOpacity={0.9}
            showCover={true}
            mobileScrollSupport={false}
            className="flipbook"
            style={{}}
            startPage={0}
            drawShadow={true}
            flippingTime={800}
            usePortrait={true}
            startZIndex={0}
            autoSize={false}
            clickEventForward={true}
            useMouseEvents={true}
            swipeDistance={30}
            showPageCorners={true}
            disableFlipByClick={false}
          >
            {/* Cover Page */}
            <MenuBookPage isCover restaurantName={restaurantName} />

            {/* Menu Pages */}
            {pages.map((page, index) => (
              <MenuBookPage 
                key={`page-${index}`}
                items={page.items}
                pageNumber={index + 1}
                categoryTitle={page.categoryTitle}
                startIndex={page.startIndex}
              />
            ))}

            {/* Back Cover */}
            <MenuBookPage isBack />
          </HTMLFlipBook>
        </div>
      </div>
    </div>
  );
};

export default FlipBookDark;
