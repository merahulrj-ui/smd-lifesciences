'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { useUI } from '@/context/UIContext';
import { FEATURED_INSIGHTS } from '@/data/navInsights';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { setMobileDrawerOpen } = useUI();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const sanitized = searchQuery.replace(/<[^>]*>?/gm, '').replace(/script/gi, '').slice(0, 100).trim();
    if (sanitized) {
      router.push(`/products?q=${encodeURIComponent(sanitized)}`);
    } else {
      router.push('/products');
    }
  };

  const getNavLinkClass = (active: boolean) =>
    `relative text-[0.95rem] font-medium px-2.5 2xl:px-3.5 py-2 transition-colors whitespace-nowrap ${
      active 
        ? 'text-blue-600 after:absolute after:bottom-[-6px] after:left-2.5 after:right-2.5 after:h-[2.5px] after:bg-blue-600 after:rounded-full font-bold' 
        : 'text-slate-700 hover:text-blue-600 hover:bg-slate-50 rounded-lg'
    }`;

  return (
    <header 
      className="bg-white border-b border-slate-200 shadow-[0_2px_10px_rgba(0,0,0,0.04)] select-none"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        width: '100%',
        height: '76px',
        zIndex: 9995,
        transform: 'translateZ(0)',
        WebkitTapHighlightColor: 'transparent',
      }}
    >
      <div className="max-w-[1400px] mx-auto h-full flex justify-between items-center px-4 sm:px-6 lg:px-8">
        
        {/* Left: Logo */}
        <div className="flex items-center shrink-0" data-nosnippet>
          <Link href="/">
            <Image 
              src="/images/smd-lifesciences-logo.webp" 
              alt="SMD Life Sciences" 
              width={121} 
              height={69} 
              className="h-[66px] w-auto transition-transform duration-300 md:hover:scale-[1.03]" 
              priority 
            />
          </Link>
        </div>

        {/* Center: Search Bar */}
        <div className="hidden lg:flex flex-1 min-w-0 max-w-[420px] mx-4 2xl:mx-8">
          <form 
            onSubmit={handleSearch} 
            className="flex items-center bg-slate-50 rounded-full py-1 pl-4 pr-1.5 border border-slate-300 transition-all duration-300 w-full hover:border-blue-400 focus-within:border-blue-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100" 
          >
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value.replace(/[<>]/g, '').slice(0, 100))}
              placeholder="Search antibodies, antigens, reagents..." 
              maxLength={100}
              className="border-none bg-transparent outline-none flex-1 text-[0.95rem] text-slate-700 pr-2" 
            />
            <button 
              type="submit" 
              aria-label="Search" 
              className="bg-blue-600 hover:bg-blue-700 text-white border-none w-[38px] h-[38px] rounded-full flex items-center justify-center cursor-pointer transition-colors shadow-sm shrink-0"
            >
              <i className="fas fa-search text-xs" aria-hidden="true"></i>
            </button>
          </form>
        </div>

        {/* Center-Right: Navigation Links */}
        <nav className="hidden xl:flex items-center gap-0.5 2xl:gap-1 shrink-0">
          <Link href="/" className={getNavLinkClass(pathname === '/')}>
            Home
          </Link>
          <Link href="/products" className={getNavLinkClass(pathname?.startsWith('/products'))}>
            Products
          </Link>
          <Link href="/recombinant-antigens" className={getNavLinkClass(pathname?.startsWith('/recombinant-antigens'))}>
            Recombinant Antigens
          </Link>
          <Link href="/monoclonal-antibodies" className={getNavLinkClass(pathname?.startsWith('/monoclonal-antibodies'))}>
            Monoclonal Antibodies
          </Link>
          <Link href="/services" className={getNavLinkClass(pathname?.startsWith('/services'))}>
            CDMO Services
          </Link>

          {/* Insights dropdown: links are always in the DOM (crawlable); shown on hover or keyboard focus */}
          <div className="relative group">
            <Link
              href="/insights"
              aria-haspopup="true"
              className={`${getNavLinkClass(pathname?.startsWith('/insights'))} inline-flex items-center gap-1.5`}
            >
              Insights
              <i className="fas fa-chevron-down text-[0.6rem] opacity-60 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden="true"></i>
            </Link>
            <div className="absolute right-0 top-full pt-3 w-[320px] invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-150">
              <div className="bg-white rounded-xl border border-slate-200 shadow-xl p-2">
                <p className="px-3 pt-2 pb-1.5 text-[0.7rem] font-bold uppercase tracking-wider text-slate-400">Popular whitepapers</p>
                {FEATURED_INSIGHTS.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/insights/${item.slug}`}
                    className="block px-3 py-2 rounded-lg text-[0.9rem] text-slate-700 hover:bg-blue-50 hover:text-blue-700 focus:bg-blue-50 focus:text-blue-700 outline-none"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="/insights"
                  className="mt-1 flex items-center justify-between px-3 py-2.5 rounded-lg border-t border-slate-100 text-[0.9rem] font-semibold text-blue-600 hover:bg-blue-50 focus:bg-blue-50 outline-none"
                >
                  View all whitepapers <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Company dropdown: About + Contact folded in to keep header width unchanged */}
          <div className="relative group">
            <Link
              href="/about"
              aria-haspopup="true"
              className={`${getNavLinkClass(pathname === '/about' || pathname === '/contact')} inline-flex items-center gap-1.5`}
            >
              Company
              <i className="fas fa-chevron-down text-[0.6rem] opacity-60 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden="true"></i>
            </Link>
            <div className="absolute right-0 top-full pt-3 w-[200px] invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-150">
              <div className="bg-white rounded-xl border border-slate-200 shadow-xl p-2">
                <Link href="/about" className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-[0.9rem] text-slate-700 hover:bg-blue-50 hover:text-blue-700 focus:bg-blue-50 focus:text-blue-700 outline-none">
                  <i className="fas fa-building w-4 text-center text-blue-600" aria-hidden="true"></i> About Us
                </Link>
                <Link href="/contact" className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-[0.9rem] text-slate-700 hover:bg-blue-50 hover:text-blue-700 focus:bg-blue-50 focus:text-blue-700 outline-none">
                  <i className="fas fa-headset w-4 text-center text-blue-600" aria-hidden="true"></i> Contact
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Mobile Hamburger Toggle */}
        <div className="flex items-center xl:hidden ml-4 shrink-0">
          <button 
            onClick={() => setMobileDrawerOpen(true)}
            className="text-slate-700 hover:text-blue-600 p-2 text-2xl cursor-pointer transition-colors flex items-center justify-center"
            aria-label="Open Navigation Drawer"
          >
            <i className="fas fa-bars"></i>
          </button>
        </div>
      </div>
    </header>
  );
}
