import FlipBookDark from '@/components/FlipBookDark';
import { menuItems, restaurantInfo } from '@/data/menuData';

export default function Home() {
  return (
    <main className="fixed inset-0 w-full h-full bg-gradient-to-br from-slate-950 via-zinc-950 to-black overflow-hidden">
      {/* Luxury Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-amber-900/10 via-transparent to-amber-900/10" />
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-amber-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-1/4 w-[600px] h-[300px] bg-orange-600/3 rounded-full blur-3xl" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-yellow-500/2 rounded-full blur-3xl" />
      
      {/* Elegant Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(circle_at_50%_50%,rgba(251,191,36,0.1),transparent_50%)]" />
      
      {/* Main FlipBook */}
      <div className="w-full h-full flex items-center justify-center">
        <FlipBookDark 
          menuItems={menuItems} 
          restaurantName={restaurantInfo.name}
        />
      </div>
    </main>
  );
}
