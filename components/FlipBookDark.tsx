'use client';

import React, { useRef, useState, useCallback } from 'react';
import HTMLFlipBook from 'react-pageflip';
import MenuBookPage from './MenuBookPage';
import { MenuItem, MenuCategory } from '@/types/menu';
import { MousePointer, QrCode, Circle } from 'lucide-react';

interface FlipBookDarkProps {
  menuItems: MenuItem[];
  restaurantName: string;
}

const FlipBookDark: React.FC<FlipBookDarkProps> = ({ menuItems, restaurantName }) => {
  const bookRef = useRef<any>(null);
  const [currentPage, setCurrentPage] = useState(0);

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

  // Split items into pages (4 items per page for better spacing)
  const pages: Array<{ items: MenuItem[]; categoryTitle?: string; startIndex: number }> = [];
  const ITEMS_PER_PAGE = 4;

  let globalItemIndex = 0; // ตัวนับรายการทั้งหมด

  categoryOrder.forEach(category => {
    const items = groupedItems[category];
    if (!items || items.length === 0) return;

    const categoryTitle = getCategoryTitle(category);
    for (let i = 0; i < items.length; i += ITEMS_PER_PAGE) {
      const pageItems = items.slice(i, i + ITEMS_PER_PAGE);
      pages.push({
        items: pageItems,
        categoryTitle: i === 0 ? categoryTitle : undefined,
        startIndex: globalItemIndex
      });
      globalItemIndex += pageItems.length;
    }
  });

  const totalPages = pages.length + 2; // +2 for cover and back

  const handleFlip = useCallback((e: any) => {
    setCurrentPage(e.data);
  }, []);

  const nextPage = () => {
    bookRef.current?.pageFlip()?.flipNext();
  };

  const prevPage = () => {
    bookRef.current?.pageFlip()?.flipPrev();
  };

  // Get page size based on screen - ปรับให้เล็กลงเพื่อไม่ทับปุ่ม
  const getPageSize = () => {
    if (typeof window !== 'undefined') {
      const width = window.innerWidth;
      if (width < 640) {
        return { width: 350, height: 500 };
      } else if (width < 1024) {
        return { width: 420, height: 600 };
      }
      return { width: 460, height: 680 };
    }
    return { width: 460, height: 680 };
  };

  const pageSize = getPageSize();

  return (
    <div className="flex flex-col items-center px-4 h-full">
      {/* FlipBook Container */}
      <div className="relative mx-auto max-w-4xl flex-1 flex items-center justify-center py-4" style={{ paddingBottom: '20px' }}>
        {/* Book Shadow */}
        <div className="absolute inset-0 blur-3xl bg-amber-600/20 transform scale-95" />
        
        {/* FlipBook */}
        <div className="relative z-10 flipbook-container shadow-2xl">
          <HTMLFlipBook
            ref={bookRef}
            width={pageSize.width}
            height={pageSize.height}
            size="fixed"
            minWidth={350}
            maxWidth={460}
            minHeight={500}
            maxHeight={680}
            maxShadowOpacity={0.8}
            showCover={true}
            mobileScrollSupport={false}
            onFlip={handleFlip}
            className="flipbook"
            style={{}}
            startPage={0}
            drawShadow={true}
            flippingTime={1000}
            usePortrait={true}
            startZIndex={0}
            autoSize={false}
            clickEventForward={true}
            useMouseEvents={true}
            swipeDistance={50}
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

      {/* Navigation Controls */}
      <div className="flex flex-col items-center gap-3 py-4 bg-black/80 backdrop-blur-md border-t border-zinc-700/50 w-full flex-shrink-0">
        {/* Page Navigation */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={prevPage}
            disabled={currentPage === 0}
            className="nav-button"
            aria-label="Previous page"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="text-zinc-400 text-sm px-4 py-2 bg-zinc-900 rounded-lg">
            {currentPage + 1} / {totalPages}
          </div>

          <button
            onClick={nextPage}
            disabled={currentPage >= totalPages - 1}
            className="nav-button"
            aria-label="Next page"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-center gap-3">
          <button className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg transition-colors duration-200 shadow-lg text-sm font-medium">
            <QrCode className="w-4 h-4 inline-block mr-2" />
            QR Menu
          </button>
          <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors duration-200 shadow-lg text-sm font-medium">
            <MousePointer className="w-4 h-4 inline-block mr-2" />
            สั่งอาหาร
          </button>
          <button className="bg-zinc-800 hover:bg-zinc-700 text-white px-4 py-2 rounded-lg transition-colors duration-200 shadow-lg text-sm font-medium">
            <Circle className="w-4 h-4 inline-block mr-2" />
            ติดต่อเรา
          </button>
        </div>
      </div>


    </div>
  );
};

export default FlipBookDark;
