import FlipBookDark from '@/components/FlipBookDark';
import { menuItems, restaurantInfo } from '@/data/menuData';
import { Star, UtensilsCrossed, Clock } from 'lucide-react';

export default function Home() {
  return (
    <div className="h-screen bg-gradient-to-br from-black via-zinc-900 to-zinc-800 relative overflow-hidden flex flex-col">
      {/* Gradient Overlay Effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-amber-900/5 via-transparent to-amber-900/5 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-amber-600/3 rounded-full blur-3xl pointer-events-none" />
      
      {/* Header */}
      <header className="flex-shrink-0 z-50 backdrop-blur-md border-b border-zinc-800/50 bg-black/80">
        <div className="container mx-auto px-4 py-2">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <h1 className="text-2xl sm:text-3xl font-bold text-amber-400 mb-1" style={{ fontFamily: 'var(--font-prompt)' }}>
                {restaurantInfo.name}
              </h1>
              <p className="text-zinc-400 text-sm" style={{ fontFamily: 'var(--font-prompt)' }}>{restaurantInfo.description}</p>
            </div>
            
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-sm">
              <div className="flex items-center gap-2 text-amber-400">
                <Star className="w-4 h-4 fill-amber-400" />
                <span className="font-semibold">4.8</span>
                <span className="text-zinc-500">(520 รีวิว)</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-300">
                <UtensilsCrossed className="w-4 h-4" />
                <span style={{ fontFamily: 'var(--font-prompt)' }}>{menuItems.length} รายการ</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-400">
                <Clock className="w-4 h-4" />
                <span style={{ fontFamily: 'var(--font-prompt)' }}>เปิด 10:00-22:00</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <FlipBookDark 
          menuItems={menuItems} 
          restaurantName={restaurantInfo.name}
        />
      </main>
    </div>
  );
}
