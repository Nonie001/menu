'use client';

import React, { forwardRef, useState } from 'react';
import Image from 'next/image';
import { MenuItem } from '@/types/menu';
import { Flame, Leaf, Star, UtensilsCrossed, Phone, Mail, Clock, X, ZoomIn } from 'lucide-react';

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
    
    // State for image modal
    const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string; name: string } | null>(null);
    
    // Clean Luxury Cover Page
    if (isCover) {
      return (
        <div ref={ref} className="book-page" data-density="hard">
          <div className="h-full w-full bg-gradient-to-br from-slate-950 via-zinc-950 to-black flex flex-col items-center justify-center px-8 py-12 relative overflow-hidden border-r border-amber-500/30">
            
            {/* Simple Background */}
            <div className="absolute inset-0 opacity-[0.02]">
              <div 
                className="absolute inset-0"
                style={{
                  backgroundImage: `radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.05) 0%, transparent 60%)`
                }}
              />
            </div>
            
            {/* Single Clean Frame */}
            <div className="absolute inset-8 border border-amber-500/30 rounded-lg" />
            
            {/* Clean Content */}
            <div className="text-center space-y-12 relative z-10 max-w-md">
              
              {/* Simple Logo */}
              <div className="mb-8">
                <div className="relative inline-block">
                  <div className="w-20 h-20 mx-auto">
                    <UtensilsCrossed className="w-full h-full text-amber-400" strokeWidth={1} />
                  </div>
                </div>
              </div>
              
              {/* Restaurant Name */}
              <div className="space-y-8">
                <div className="space-y-3">
                  <h1 
                    className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-amber-200 via-yellow-300 to-amber-400 leading-tight"
                    style={{ fontFamily: 'var(--font-playfair)' }}
                  >
                    BAAN SUAN
                  </h1>
                  <div className="text-base text-amber-200/70 font-light tracking-[0.3em] uppercase" style={{ fontFamily: 'var(--font-playfair)' }}>
                    Restaurant
                  </div>
                </div>
                
                {/* Simple Divider */}
                <div className="flex items-center justify-center">
                  <div className="w-16 h-px bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />
                </div>
                
                {/* Clean Subtitles */}
                <div className="space-y-6">
                  <p 
                    className="text-xl text-amber-100/80 font-light tracking-[0.2em] uppercase"
                    style={{ fontFamily: 'var(--font-playfair)', fontStyle: 'italic' }}
                  >
                    Menu Collection
                  </p>
                  <p 
                    className="text-sm text-amber-200/50 font-light"
                    style={{ fontFamily: 'var(--font-playfair)' }}
                  >
                    Authentic Thai Cuisine
                  </p>
                </div>
              </div>
            </div>
            
            {/* Simple Footer */}
            <div className="absolute bottom-8 left-0 right-0 text-center">
              <div className="text-xs text-amber-200/30 font-light tracking-wide" style={{ fontFamily: 'var(--font-playfair)' }}>
                2025
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Luxury Back Cover Page
    if (isBack) {
      return (
        <div ref={ref} className="book-page" data-density="hard">
          <div className="h-full w-full bg-gradient-to-br from-black via-slate-950 to-zinc-950 flex flex-col items-center justify-center px-6 py-4 border-l border-amber-500/30 relative overflow-hidden">
            
            {/* Premium Background */}
            <div className="absolute inset-0 opacity-[0.04]">
              <div 
                className="absolute inset-0"
                style={{
                  backgroundImage: `radial-gradient(circle at 75% 25%, rgba(212, 175, 55, 0.1) 0%, transparent 60%), radial-gradient(circle at 25% 75%, rgba(255, 215, 0, 0.06) 0%, transparent 60%)`
                }}
              />
            </div>
            
            {/* Luxury Frame */}
            <div className="absolute inset-6 border-2 border-amber-500/30 rounded-xl" />
            
            <div className="text-center space-y-8 relative z-10 max-w-sm">
              
              {/* Elegant Star */}
              <div className="relative">
                <div className="text-4xl text-transparent bg-clip-text bg-gradient-to-br from-amber-300 to-yellow-500">
                  <div className="inline-block animate-pulse" style={{ animationDuration: '2s' }}>✦</div>
                </div>
                <div className="absolute -inset-4 bg-gradient-radial from-amber-400/20 to-transparent blur-lg" />
              </div>
              
              {/* Thank You Message */}
              <div className="space-y-4">
                <h2 
                  className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-amber-300 via-yellow-400 to-amber-500 drop-shadow-lg" 
                  style={{ fontFamily: 'var(--font-prompt)' }}
                >
                  ขอบคุณ
                </h2>
                <p 
                  className="text-2xl text-amber-100/80 font-light tracking-wider" 
                  style={{ fontFamily: 'var(--font-playfair)', fontStyle: 'italic' }}
                >
                  Thank You
                </p>
              </div>
              
              {/* Elegant Divider */}
              <div className="flex items-center justify-center gap-4 my-6">
                <div className="w-12 h-px bg-gradient-to-r from-transparent via-amber-400/60 to-amber-400" />
                <div className="relative">
                  <div className="w-1.5 h-1.5 bg-amber-400 rounded-full" />
                  <div className="absolute -inset-1 bg-amber-400/30 rounded-full blur-sm" />
                </div>
                <div className="w-12 h-px bg-gradient-to-l from-transparent via-amber-400/60 to-amber-400" />
              </div>
              
              {/* Contact Information */}
              <div className="text-amber-100/70 space-y-4 text-sm">
                <div className="flex items-center justify-center gap-3 font-light">
                  <Phone className="w-4 h-4 text-amber-400" />
                  <span>02-123-4567</span>
                </div>
                <div className="flex items-center justify-center gap-3 font-light">
                  <Mail className="w-4 h-4 text-amber-400" />
                  <span>info@baansuan.com</span>
                </div>
                <p className="text-xs text-amber-200/50 mt-4" style={{ fontFamily: 'var(--font-prompt)' }}>
                  123 ถนนสุขุมวิท กรุงเทพฯ 10110
                </p>
              </div>
              
              {/* Opening Hours */}
              <div className="mt-8 pt-6 border-t border-amber-500/20">
                <div className="flex items-center justify-center gap-2 text-xs text-amber-200/60 tracking-wide">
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

    // Empty Page
    if (!items || items.length === 0) {
      return (
        <div ref={ref} className="book-page">
          <div className="h-full w-full bg-zinc-950 flex items-center justify-center">
            <p className="text-zinc-600">หน้าว่าง</p>
          </div>
        </div>
      );
    }

    // Full Height Menu Page
    return (
      <div ref={ref} className="book-page">
        <div className="h-full w-full bg-gradient-to-br from-slate-950 via-zinc-950 to-black px-4 py-3 relative border-r border-amber-500/20 flex flex-col">
          
          {/* Minimal Background */}
          <div className="absolute inset-0 opacity-[0.02]">
            <div 
              className="absolute inset-0 bg-gradient-to-br from-amber-500/3 via-transparent to-transparent"
            />
          </div>

          {/* Page Number */}
          <div className="absolute top-2 right-3 text-sm text-amber-300/50 font-light bg-amber-500/10 px-2 py-1 rounded border border-amber-500/20">
            {pageNumber}
          </div>

          {/* Category Title */}
          {categoryTitle && (
            <div className="mb-4 pb-2 relative flex-shrink-0">
              <div className="text-center relative">
                <div className="relative py-2 px-3">
                  <h2 
                    className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 mb-1 leading-tight" 
                    style={{ fontFamily: 'var(--font-prompt)' }}
                  >
                    {categoryTitle.split('·')[0].trim()}
                  </h2>
                  {categoryTitle.split('·')[1] && (
                    <p 
                      className="text-sm text-amber-200/60 font-light" 
                      style={{ fontFamily: 'var(--font-playfair)', fontStyle: 'italic' }}
                    >
                      {categoryTitle.split('·')[1].trim()}
                    </p>
                  )}
                </div>
              </div>
              
              {/* Simple Divider */}
              <div className="flex items-center justify-center mt-2">
                <div className="w-8 h-px bg-amber-500/40" />
              </div>
            </div>
          )}

          {/* Clean Menu Items - 4 per page */}
          <div className="flex-1 space-y-5 relative z-10">
            {items.map((item, index) => (
              <div key={item.id} className="group relative">
                
                {/* Clean Card Layout */}
                <div className="bg-gradient-to-r from-zinc-900/60 via-slate-900/50 to-zinc-900/60 border border-amber-500/20 rounded-lg p-5 hover:bg-gradient-to-r hover:from-zinc-800/70 hover:via-slate-800/60 hover:to-zinc-800/70 hover:border-amber-400/30 transition-all duration-300 relative overflow-hidden">
                  
                  {/* Main Content */}
                  <div className="flex items-center gap-4 relative z-10">
                    
                    {/* Left: Image */}
                    <div className="flex-shrink-0">
                      <div className="relative">
                        {/* Clickable image */}
                        <div 
                          className="relative w-20 h-20 rounded-lg overflow-hidden border border-amber-500/30 shadow-md cursor-pointer group/image"
                          onClick={() => setSelectedImage({ 
                            src: item.image, 
                            alt: item.name, 
                            name: item.name 
                          })}
                        >
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                            sizes="80px"
                          />
                          
                          {/* Zoom overlay */}
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/image:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                            <ZoomIn className="w-4 h-4 text-white" />
                          </div>
                        </div>
                        
                        {/* Number Badge */}
                        <div className="absolute -top-1 -left-1 w-6 h-6 rounded-full bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center text-black font-bold text-xs shadow-md border border-zinc-900">
                          {startIndex + index + 1}
                        </div>
                      </div>
                    </div>
                    
                    {/* Center: Content */}
                    <div className="flex-1 min-w-0 px-3">
                      
                      {/* Title Section */}
                      <div className="mb-2">
                        <h3 
                          className="text-xl font-bold text-white leading-tight group-hover:text-amber-200 transition-colors duration-300" 
                          style={{ fontFamily: 'var(--font-prompt)' }}
                        >
                          {item.name}
                        </h3>
                        
                        {item.nameEn && (
                          <p 
                            className="text-base text-amber-200/60 italic leading-tight mt-1" 
                            style={{ fontFamily: 'var(--font-playfair)' }}
                          >
                            {item.nameEn}
                          </p>
                        )}
                      </div>

                      {/* Description */}
                      {item.description && (
                        <div className="mb-3">
                          <p 
                            className="text-sm text-zinc-300/80 leading-relaxed line-clamp-2" 
                            style={{ fontFamily: 'var(--font-prompt)' }}
                          >
                            {item.description}
                          </p>
                        </div>
                      )}
                      
                      {/* Badges */}
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {item.isRecommended && (
                          <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black text-xs px-2 py-1 rounded-full font-bold flex items-center gap-1 shadow-sm">
                            <Star className="w-2.5 h-2.5 fill-current" />
                            <span>แนะนำ</span>
                          </span>
                        )}
                        
                        {item.isSpicy && (
                          <span className="bg-gradient-to-r from-red-500 to-red-600 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1 shadow-sm">
                            <Flame className="w-2.5 h-2.5" />
                            <span>เผ็ด</span>
                          </span>
                        )}
                        
                        {item.isVegetarian && (
                          <span className="bg-gradient-to-r from-green-500 to-emerald-600 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1 shadow-sm">
                            <Leaf className="w-2.5 h-2.5" />
                            <span>มังสวิรัติ</span>
                          </span>
                        )}
                      </div>
                    </div>
                    
                    {/* Right: Price */}
                    <div className="text-right flex-shrink-0">
                      <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-amber-300 via-yellow-400 to-amber-500">
                        ฿{item.price}
                      </div>
                      <div className="text-sm text-amber-200/50 uppercase tracking-wide font-light">
                        THB
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>


        </div>

        {/* Image Modal */}
        {selectedImage && (
          <div 
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-4xl max-h-full">
              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white hover:text-amber-400 transition-colors duration-200 flex items-center gap-2"
              >
                <X className="w-6 h-6" />
                <span className="text-sm">ปิด</span>
              </button>
              
              {/* Image Container */}
              <div className="relative bg-white rounded-lg overflow-hidden shadow-2xl">
                <div className="relative w-full h-96">
                  <Image
                    src={selectedImage.src}
                    alt={selectedImage.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
                    priority
                  />
                </div>
                
                {/* Image Caption */}
                <div className="bg-gradient-to-r from-zinc-900 to-slate-900 text-white p-4">
                  <h3 
                    className="text-lg font-bold text-amber-300 mb-1" 
                    style={{ fontFamily: 'var(--font-prompt)' }}
                  >
                    {selectedImage.name}
                  </h3>
                  <p className="text-sm text-gray-300">คลิกที่ไหนก็ได้เพื่อปิด</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
);

MenuBookPage.displayName = 'MenuBookPage';

export default MenuBookPage;
