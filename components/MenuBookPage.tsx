'use client';

import React, { forwardRef } from 'react';
import Image from 'next/image';
import { MenuItem } from '@/types/menu';
import { Flame, Leaf, Star, UtensilsCrossed, Phone, Mail, Clock } from 'lucide-react';

interface MenuBookPageProps {
  items?: MenuItem[];
  pageNumber?: number;
  isCover?: boolean;
  isBack?: boolean;
  restaurantName?: string;
  categoryTitle?: string;
  startIndex?: number;
}

const MenuBookPage = forwardRef<HTMLDivElement, MenuBookPageProps>(
  ({ items, pageNumber, isCover, isBack, restaurantName, categoryTitle, startIndex = 0 }, ref) => {
    // Cover Page
    if (isCover) {
      return (
        <div
          ref={ref}
          className="book-page"
          data-density="hard"
        >
          <div className="h-full w-full bg-gradient-to-br from-zinc-900 via-zinc-800 to-black flex flex-col items-center justify-center p-12 border-r border-amber-600/20 relative overflow-hidden">
            {/* Decorative patterns */}
            <div className="absolute inset-0 opacity-[0.07]">
              <div className="absolute top-10 left-10 w-32 h-32 border-2 border-amber-400 rounded-full animate-pulse" style={{ animationDuration: '3s' }} />
              <div className="absolute bottom-10 right-10 w-40 h-40 border-2 border-amber-400 rounded-full animate-pulse" style={{ animationDuration: '4s' }} />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-amber-400/30 rounded-full" />
            </div>
            
            {/* Golden Frame */}
            <div className="absolute inset-8 border-2 border-amber-600/20 rounded-lg" />
            <div className="absolute inset-10 border border-amber-600/10 rounded-lg" />
            
            <div className="text-center space-y-10 relative z-10">
              <div className="mb-4">
                <div className="relative inline-block">
                  <UtensilsCrossed className="w-24 h-24 mx-auto text-amber-400 drop-shadow-lg" strokeWidth={1.5} />
                  <div className="absolute -inset-4 bg-amber-400/10 rounded-full blur-xl" />
                </div>
              </div>
              
              <div>
                <h1 className="text-7xl font-bold mb-8 text-amber-400 drop-shadow-2xl leading-tight" style={{ fontFamily: 'var(--font-playfair)' }}>
                  {restaurantName || 'Restaurant'}
                </h1>
                <div className="flex items-center justify-center gap-4 mb-8">
                  <div className="w-20 h-px bg-gradient-to-r from-transparent via-amber-400 to-amber-400" />
                  <div className="w-3 h-3 bg-amber-400 rounded-full shadow-lg shadow-amber-400/50" />
                  <div className="w-20 h-px bg-gradient-to-l from-transparent via-amber-400 to-amber-400" />
                </div>
                <p className="text-3xl text-zinc-400 font-light tracking-[0.4em]" style={{ fontFamily: 'var(--font-playfair)', fontStyle: 'italic' }}>
                  MENU BOOK
                </p>
                <p className="text-lg text-zinc-500 font-light mt-4 tracking-wide" style={{ fontFamily: 'var(--font-playfair)' }}>
                  Fine Dining Experience
                </p>
              </div>
            </div>
            
            <div className="absolute bottom-10 left-0 right-0 text-center text-xs text-zinc-700 font-light tracking-widest">
              DIGITAL RESTAURANT MENU · 2025
            </div>
          </div>
        </div>
      );
    }

    // Back Cover Page
    if (isBack) {
      return (
        <div
          ref={ref}
          className="book-page"
          data-density="hard"
        >
          <div className="h-full w-full bg-gradient-to-br from-black via-zinc-800 to-zinc-900 flex flex-col items-center justify-center p-12 border-l border-amber-600/20 relative overflow-hidden">
            {/* Decorative patterns */}
            <div className="absolute inset-0 opacity-[0.05]">
              <div className="absolute top-10 right-10 w-32 h-32 border-2 border-amber-400 rounded-full" />
              <div className="absolute bottom-10 left-10 w-40 h-40 border-2 border-amber-400 rounded-full" />
            </div>
            
            {/* Golden Frame */}
            <div className="absolute inset-8 border-2 border-amber-600/20 rounded-lg" />
            
            <div className="text-center space-y-10 relative z-10">
              <div className="text-6xl text-amber-400">
                <div className="inline-block animate-pulse">✦</div>
              </div>
              
              <div>
                <h2 className="text-6xl font-bold text-amber-400 mb-4 drop-shadow-lg" style={{ fontFamily: 'var(--font-prompt)' }}>
                  ขอบคุณ
                </h2>
                <p className="text-3xl text-zinc-400 font-light tracking-wider" style={{ fontFamily: 'var(--font-playfair)', fontStyle: 'italic' }}>
                  Thank You
                </p>
              </div>
              
              <div className="flex items-center justify-center gap-3 my-8">
                <div className="w-12 h-px bg-gradient-to-r from-transparent via-amber-400 to-amber-400" />
                <div className="w-2 h-2 bg-amber-400 rounded-full" />
                <div className="w-12 h-px bg-gradient-to-l from-transparent via-amber-400 to-amber-400" />
              </div>
              
              <div className="text-zinc-400 space-y-4 text-base">
                <div className="flex items-center justify-center gap-3 font-light">
                  <Phone className="w-4 h-4 text-amber-400" />
                  <span>02-123-4567</span>
                </div>
                <div className="flex items-center justify-center gap-3 font-light">
                  <Mail className="w-4 h-4 text-amber-400" />
                  <span>info@baansuan.com</span>
                </div>
                <p className="text-sm text-zinc-600 mt-6" style={{ fontFamily: 'var(--font-prompt)' }}>
                  123 ถนนสุขุมวิท กรุงเทพฯ 10110
                </p>
              </div>
              
              <div className="mt-12 pt-8 border-t border-amber-600/20">
                <div className="flex items-center justify-center gap-2 text-xs text-zinc-600 tracking-wider">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span style={{ fontFamily: 'var(--font-prompt)' }}>
                    เปิดบริการทุกวัน · 10:00 - 22:00
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Menu Page with multiple items
    if (!items || items.length === 0) {
      return (
        <div ref={ref} className="book-page">
          <div className="h-full w-full bg-zinc-900 flex items-center justify-center">
            <p className="text-zinc-600">หน้าว่าง</p>
          </div>
        </div>
      );
    }

    return (
      <div ref={ref} className="book-page">
        <div className="h-full w-full bg-gradient-to-br from-zinc-900 via-zinc-900 to-black p-8 relative border-r border-zinc-800/50">
          {/* Subtle Background Pattern */}
          <div className="absolute inset-0 opacity-[0.03]">
            <div className="absolute top-10 right-10 w-32 h-32 border border-amber-400/30 rounded-full" />
            <div className="absolute bottom-10 left-10 w-24 h-24 border border-amber-400/20 rounded-full" />
          </div>

          {/* Page Number */}
          <div className="absolute top-4 right-4 text-xs text-zinc-500 font-light">
            {pageNumber}
          </div>

          {/* Category Title (if provided) */}
          {categoryTitle && (
            <div className="mb-8 pb-4 relative">
              <div className="text-center">
                <h2 className="text-3xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent mb-1" style={{ fontFamily: 'var(--font-prompt)' }}>
                  {categoryTitle.split('·')[0].trim()}
                </h2>
                <p className="text-sm text-zinc-500 font-light tracking-wide" style={{ fontFamily: 'var(--font-playfair)', fontStyle: 'italic' }}>
                  {categoryTitle.split('·')[1]?.trim()}
                </p>
              </div>
              {/* Simple Divider */}
              <div className="flex items-center justify-center mt-4">
                <div className="w-16 h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
              </div>
            </div>
          )}

          {/* Menu Items - Clean Grid Layout */}
          <div className="grid grid-cols-1 gap-5 relative z-10">
            {items.map((item, index) => (
              <div 
                key={item.id} 
                className="group relative"
              >
                {/* Clean Item Card */}
                <div className="flex items-center gap-4 p-5 rounded-xl bg-zinc-900/60 border border-zinc-800/50 hover:border-amber-500/40 hover:bg-zinc-800/40 transition-all duration-300 shadow-sm hover:shadow-lg">
                  
                  {/* Left: Number Circle */}
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-600 to-teal-800 flex items-center justify-center text-white font-bold text-sm shadow-md">
                      {startIndex + index + 1}
                    </div>
                  </div>

                  {/* Food Image */}
                  <div className="flex-shrink-0">
                    <div className="relative w-20 h-20 rounded-lg overflow-hidden border border-zinc-700/40 shadow-md">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        sizes="80px"
                      />
                    </div>
                  </div>

                  {/* Content Area */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      
                      {/* Left Content */}
                      <div className="flex-1 pr-4">
                        {/* Title */}
                        <h3 className="text-lg font-bold text-white leading-tight mb-1 group-hover:text-amber-400 transition-colors duration-300" style={{ fontFamily: 'var(--font-prompt)' }}>
                          {item.name}
                        </h3>
                        
                        {/* English Name */}
                        {item.nameEn && (
                          <p className="text-xs text-zinc-400 italic mb-2" style={{ fontFamily: 'var(--font-playfair)' }}>
                            {item.nameEn}
                          </p>
                        )}
                        
                        {/* Description */}
                        <p className="text-sm text-zinc-300 leading-relaxed line-clamp-2 mb-3" style={{ fontFamily: 'var(--font-prompt)' }}>
                          {item.description}
                        </p>
                        
                        {/* Badges Row */}
                        <div className="flex items-center gap-2 mb-2">
                          {item.isRecommended && (
                            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black text-xs px-3 py-1 rounded-full font-bold flex items-center gap-1 shadow-lg">
                              <Star className="w-3 h-3 fill-current" />
                              Best Seller
                            </span>
                          )}
                          {item.isSpicy && (
                            <span className="bg-gradient-to-r from-red-500 to-red-600 text-white text-xs px-3 py-1 rounded-full font-medium flex items-center gap-1 shadow-lg">
                              <Flame className="w-3 h-3" />
                              <span style={{ fontFamily: 'var(--font-prompt)' }}>
                                {item.spicyLevel ? `เผ็ด ${item.spicyLevel}` : 'เผ็ด'}
                              </span>
                            </span>
                          )}
                          {item.isVegetarian && (
                            <span className="bg-gradient-to-r from-green-500 to-green-600 text-white text-xs px-3 py-1 rounded-full font-medium flex items-center gap-1 shadow-lg">
                              <Leaf className="w-3 h-3" />
                              <span style={{ fontFamily: 'var(--font-prompt)' }}>
                                มังสวิรัติ
                              </span>
                            </span>
                          )}
                        </div>
                      </div>
                      
                      {/* Right: Price */}
                      <div className="flex-shrink-0 text-right">
                        <div className="text-2xl font-bold text-amber-400 mb-1">
                          ฿{item.price}
                        </div>
                        <div className="text-xs text-zinc-500 uppercase">
                          THB
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Minimal Decorative Elements */}
          <div className="absolute top-4 left-2 w-1 h-8 bg-gradient-to-b from-amber-500/30 to-transparent rounded-full" />
          <div className="absolute bottom-4 right-2 w-1 h-6 bg-gradient-to-t from-amber-500/20 to-transparent rounded-full" />
        </div>
      </div>
    );
  }
);

MenuBookPage.displayName = 'MenuBookPage';

export default MenuBookPage;
