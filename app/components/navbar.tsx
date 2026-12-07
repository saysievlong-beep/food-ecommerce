'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  User,
  LogOut,
  ShoppingBag,
  ShoppingCart,
  Receipt,
  Phone,
  ChevronDown,
  Gift,
  Home,
  UtensilsCrossed,
  BookOpen,
  MessageSquare,
  Crown,
} from 'lucide-react';
import PersonalInfoModal from './PersonalInfoModal';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [cartBounce, setCartBounce] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const prevCartCountRef = useRef<number>(0);
  const pathname = usePathname();
  const router = useRouter();

  const { t, language, setLanguage, toggleLanguage, isKhmer } = useLanguage();
  const { isLoggedIn, user, isVip, openVipModal, logout } = useAuth();
  const {
    orders,
    totalCartCount,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
  } = useOrders();
  const displayName = user?.name || 'Alex Vance';
  const displayEmail = user?.email || 'alex.vance@example.com';
  const displayPhone = user?.phone || '+855 12 345 678';
  const avatarLetter = displayName.charAt(0).toUpperCase();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (totalCartCount > prevCartCountRef.current) {
      setCartBounce(true);
      const timer = setTimeout(() => setCartBounce(false), 600);
      prevCartCountRef.current = totalCartCount;
      return () => clearTimeout(timer);
    }
    prevCartCountRef.current = totalCartCount;
  }, [totalCartCount]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogoutAction = () => {
    logout();
    setIsUserMenuOpen(false);
    setIsCartDrawerOpen(false);
    if (pathname?.startsWith('/admin') || pathname?.startsWith('/pos')) {
      router.push('/');
    }
  };

  const handleOpenCartAside = () => {
    setIsUserMenuOpen(false);
    setIsCartDrawerOpen(true);
  };

  const navLinks = [
    { name: t('nav.home', 'Home'), href: '/', icon: Home },
    { name: t('nav.food', 'Food'), href: '/Food', icon: UtensilsCrossed },
    { name: t('nav.blog', 'Blog'), href: '/Blog', icon: BookOpen },
    { name: t('nav.contact', 'Contact'), href: '/Contact', icon: MessageSquare },
  ];

  return (
    <>
      <nav
        className={`sticky top-0 z-40 w-full bg-white transition-all duration-200 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-gray-200/80'
            : 'bg-white border-b border-gray-200'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Responsive layout: Logo (left), Navigation (center), Switch Language + Cart + User (right) */}
          <div className="grid grid-cols-2 md:grid-cols-[auto_1fr_auto] lg:grid-cols-[1fr_auto_1fr] h-16 items-center gap-2 md:gap-3">
            {/* Logo (Left aligned) */}
            <div className="flex justify-start">
              <Link
                href="/"
                className="text-2xl font-bold text-emerald-600 hover:text-emerald-700 transition-colors flex items-center gap-1.5 group shrink-0"
              >
                <img
                  src="/image/logo.png"
                  alt="TastyByte Logo"
                  className="h-11 sm:h-12 lg:h-14 xl:h-16 w-auto object-contain transition-transform group-hover:scale-105"
                />
              </Link>
            </div>

            {/* Desktop & Tablet Navigation (Centered with Active Dot) */}
            <div className="hidden md:flex justify-center gap-1 lg:gap-4 xl:gap-6">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive =
                  pathname === link.href ||
                  (link.href !== '/' && pathname?.toLowerCase().startsWith(link.href.toLowerCase()));

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    style={{ whiteSpace: 'nowrap', wordBreak: 'keep-all' }}
                    className={`relative inline-flex items-center gap-1.5 lg:gap-2 px-2.5 lg:px-3 xl:px-3.5 py-2 rounded-full text-xs lg:text-sm font-semibold transition-all duration-200 whitespace-nowrap shrink-0 min-w-max group ${
                      isActive ? 'text-emerald-600' : 'text-gray-700 hover:text-emerald-600'
                    }`}
                  >
                    <Icon
                      size={17}
                      className={`shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                        isActive
                          ? 'text-emerald-600 stroke-[2.4]'
                          : 'text-gray-500 group-hover:text-emerald-600 stroke-[1.8]'
                      }`}
                    />
                    <span
                      style={{ whiteSpace: 'nowrap', wordBreak: 'keep-all', display: 'inline-block' }}
                      className="whitespace-nowrap leading-normal select-none tracking-normal"
                    >
                      {link.name}
                    </span>
                    {isActive && (
                      <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-1 w-5 rounded-full bg-emerald-600 shadow-xs" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Right: Language Switch (EN / KH) + Cart Icon + User Profile / Login Button (Desktop) */}
            <div className="hidden md:flex justify-end items-center gap-2 lg:gap-2.5">
              {/* Switch Language English / Khmer Pill */}
              <div
                className="inline-flex items-center rounded-full bg-gray-100 p-0.5 border border-gray-200 shadow-2xs shrink-0"
                role="group"
                aria-label="Switch language"
              >
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                    language === 'en'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                  title="Switch to English"
                >
                  <span className="fi fi-us rounded-[2px] text-[10px]" />
                  <span>EN</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('kh')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                    language === 'kh'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                  title="ប្តូរទៅភាសាខ្មែរ"
                >
                  <span className="fi fi-kh rounded-[2px] text-[10px]" />
                  <span>ខ្មែរ</span>
                </button>
              </div>

              {/* Cart Icon Button (opens right-side Cart Aside) */}
              <button
                type="button"
                onClick={handleOpenCartAside}
                className={`relative p-2 rounded-full border transition-all cursor-pointer shadow-2xs ${
                  isCartDrawerOpen || totalCartCount > 0
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                    : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100 hover:text-emerald-600'
                }`}
                aria-label="Open Cart Aside"
                title={isKhmer ? 'មើលមុខម្ហូបក្នុងកន្ត្រក' : 'View Added Cart Menu'}
              >
                <ShoppingCart
                  size={18}
                  className={`transition-transform ${cartBounce ? 'scale-125' : ''}`}
                />
                {totalCartCount > 0 && (
                  <span
                    className={`absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-black flex items-center justify-center shadow-sm bg-amber-400 text-gray-950 border border-white leading-none ${
                      cartBounce ? 'animate-bounce' : ''
                    }`}
                  >
                    {totalCartCount}
                  </span>
                )}
              </button>

              {/* User Profile / Login Button */}
              <div ref={userMenuRef}>
                {isLoggedIn ? (
                  <div className="relative">
                    {/* Desktop / Tablet User Button */}
                    <button
                      type="button"
                      onClick={() => {
                        setIsUserMenuOpen(!isUserMenuOpen);
                        setIsCartDrawerOpen(false);
                      }}
                      className="flex items-center gap-2 px-2.5 lg:px-3 py-1.5 rounded-full bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-800 transition-all cursor-pointer shadow-2xs"
                    >
                      <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shadow-xs overflow-hidden border border-emerald-500 shrink-0">
                        {user?.avatar ? (
                          <img
                            src={user.avatar}
                            alt={displayName}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span className="text-xs font-bold leading-none select-none">{avatarLetter}</span>
                        )}
                      </div>
                      <div className="text-left hidden lg:block">
                        <div className="text-xs font-bold text-gray-900 leading-none max-w-[110px] truncate">
                          {displayName}
                        </div>
                        <div className="mt-0.5">
                          {isVip ? (
                            <span className="text-[10px] text-amber-600 font-black leading-none flex items-center gap-1">
                              <Crown size={11} className="fill-amber-500 text-amber-500" />
                              <span>{isKhmer ? 'សមាជិក VIP' : 'VIP Member'}</span>
                            </span>
                          ) : (
                            <span className="text-[10px] text-emerald-700 font-semibold leading-none flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                              <span>{isKhmer ? 'សមាជិកធម្មតា' : 'Normal Member'}</span>
                            </span>
                          )}
                        </div>
                      </div>
                      <ChevronDown size={14} className="text-gray-500 shrink-0" />
                    </button>

                    {/* User Dropdown Menu */}
                    {isUserMenuOpen && (
                      <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50 animate-fadeIn">
                        <Link
                          href="/account?tab=personal-info"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="block px-4 py-2.5 border-b border-gray-100 hover:bg-gray-50/80 transition-colors cursor-pointer group"
                        >
                          <div className="flex items-center justify-between">
                            <p className="text-xs font-bold text-gray-900 group-hover:text-emerald-700 transition-colors">
                              {displayName}
                            </p>
                            <span className="text-[10px] text-blue-600 font-semibold group-hover:underline">
                              {isKhmer ? 'គ្រប់គ្រង →' : 'Manage →'}
                            </span>
                          </div>
                          <p className="text-[11px] text-gray-500 truncate">{displayEmail}</p>
                          {displayPhone && (
                            <p className="text-[11px] text-emerald-700 font-medium flex items-center gap-1 mt-0.5">
                              <Phone size={11} />
                              <span>{displayPhone}</span>
                            </p>
                          )}
                        </Link>

                        {/* Member Tier & Upgrade to VIP Button in Dropdown */}
                        <div className="px-4 py-2.5 border-b border-gray-100 bg-slate-50/70">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-gray-600">
                              {isKhmer ? 'កម្រិតសមាជិក' : 'Member Level'}:
                            </span>
                            {isVip ? (
                              <span className="inline-flex items-center gap-1 text-[10px] font-black text-amber-900 bg-amber-100 border border-amber-300 px-2 py-0.5 rounded-full">
                                <Crown size={11} className="fill-amber-600 text-amber-600" />
                                <span>{isKhmer ? 'សមាជិក VIP' : 'VIP Member'}</span>
                              </span>
                            ) : (
                              <span className="text-[10px] font-bold text-slate-700 bg-slate-200/80 px-2 py-0.5 rounded-full">
                                {isKhmer ? 'សមាជិកធម្មតា' : 'Normal Member'}
                              </span>
                            )}
                          </div>

                          {!isVip && (
                            <button
                              type="button"
                              onClick={() => {
                                setIsUserMenuOpen(false);
                                openVipModal();
                              }}
                              className="w-full mt-2 py-1.5 px-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-slate-950 font-black text-[10.5px] shadow-2xs active:scale-95 cursor-pointer flex items-center justify-center gap-1.5 transition-all"
                            >
                              <Crown size={12} className="fill-slate-950" />
                              <span>{isKhmer ? 'ដំឡើង VIP ($9.99)' : 'Upgrade to VIP ($9.99)'}</span>
                            </button>
                          )}
                        </div>

                        <div className="py-1">
                          <Link
                            href="/account?tab=personal-info"
                            onClick={() => setIsUserMenuOpen(false)}
                            className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors text-left cursor-pointer"
                          >
                            <User size={14} className="text-emerald-600" />
                            <span>{t('nav.profile', 'Personal Info & Profile')}</span>
                          </Link>

                          <Link
                            href="/account?tab=rewards-coupons"
                            onClick={() => setIsUserMenuOpen(false)}
                            className="w-full flex items-center justify-between px-4 py-2 text-xs font-medium text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors text-left cursor-pointer"
                          >
                            <span className="flex items-center gap-2.5">
                              <Gift size={14} className="text-amber-500" />
                              <span>{t('nav.rewards', 'Rewards & Coupons')}</span>
                            </span>
                            <span className="text-[10px] bg-amber-100 text-amber-900 border border-amber-200 px-1.5 py-0.5 rounded-full font-black">
                              {user?.rewardPoints || 0} {isKhmer ? 'ពិន្ទុ' : 'pts'}
                            </span>
                          </Link>

                          <Link
                            href="/Orders"
                            onClick={() => setIsUserMenuOpen(false)}
                            className="flex items-center justify-between px-4 py-2 text-xs font-semibold text-gray-800 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                          >
                            <span className="flex items-center gap-2.5">
                              <Receipt size={14} className="text-emerald-600" />
                              <span>{t('nav.orders', 'My Orders & Bills')}</span>
                            </span>
                            <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded-full font-bold">
                              {orders.length}
                            </span>
                          </Link>

                          <Link
                            href="/Food"
                            onClick={() => setIsUserMenuOpen(false)}
                            className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                          >
                            <ShoppingBag size={14} className="text-emerald-600" />
                            <span>{t('nav.orderMenu', 'Food Menu & Cart')}</span>
                          </Link>
                        </div>

                        <div className="border-t border-gray-100 pt-1">
                          <button
                            type="button"
                            onClick={handleLogoutAction}
                            className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 transition-colors text-left cursor-pointer"
                          >
                            <LogOut size={14} />
                            <span>{t('nav.logout', 'Sign Out')}</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href="/login"
                    className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-3.5 py-2 rounded-xl shadow-xs transition-all active:scale-95 cursor-pointer whitespace-nowrap"
                    aria-label="User Login"
                  >
                    <User size={15} />
                    <span>{t('nav.login', 'Login / Sign In')}</span>
                  </Link>
                )}
              </div>
            </div>

            {/* Mobile Actions (Language Toggle, Cart Aside, Account Avatar) */}
            <div className="md:hidden flex items-center justify-end gap-2">
              {/* Mobile Language Switch Pill */}
              <button
                type="button"
                onClick={toggleLanguage}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-gray-100 hover:bg-emerald-50 border border-gray-200 text-gray-800 text-[11px] font-bold transition-all active:scale-95 cursor-pointer"
                aria-label="Switch Language"
                title={isKhmer ? 'Switch to English' : 'ប្តូរទៅភាសាខ្មែរ'}
              >
                <span className={`fi ${isKhmer ? 'fi-kh' : 'fi-us'} rounded-[2px] text-[10px]`} />
                <span>{isKhmer ? 'ខ្មែរ' : 'EN'}</span>
              </button>

              {/* Mobile Cart Icon Button (opens right-side Cart Aside) */}
              <button
                type="button"
                onClick={handleOpenCartAside}
                className={`relative p-2 rounded-full border transition-all active:scale-95 cursor-pointer ${
                  isCartDrawerOpen || totalCartCount > 0
                    ? 'text-emerald-700 bg-emerald-50 border-emerald-200 hover:bg-emerald-100'
                    : 'text-gray-700 bg-gray-50 border-gray-200 hover:text-emerald-600 hover:bg-emerald-50'
                }`}
                aria-label="Open Cart Aside"
              >
                <ShoppingCart
                  size={18}
                  className={`transition-transform ${cartBounce ? 'scale-125' : ''}`}
                />
                {totalCartCount > 0 && (
                  <span
                    className={`absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-black flex items-center justify-center shadow-sm bg-amber-400 text-gray-950 border border-white leading-none ${
                      cartBounce ? 'animate-bounce' : ''
                    }`}
                  >
                    {totalCartCount}
                  </span>
                )}
              </button>

              {/* Mobile Account Avatar (loads user image / initial badge) */}
              {isLoggedIn ? (
                <Link
                  href="/account?tab=personal-info"
                  className="relative w-9 h-9 rounded-full shrink-0 transition-transform active:scale-95"
                  aria-label="My Account"
                  title={displayName}
                >
                  <div
                    className={`w-full h-full rounded-full overflow-hidden flex items-center justify-center text-white font-extrabold text-xs shadow-xs ${
                      isVip
                        ? 'ring-2 ring-amber-400 bg-gradient-to-br from-amber-500 to-amber-600'
                        : 'ring-2 ring-emerald-500/80 bg-gradient-to-br from-emerald-600 to-teal-700'
                    }`}
                  >
                    {user?.avatar ? (
                      <img
                        src={user.avatar}
                        alt={displayName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="leading-none select-none">{avatarLetter}</span>
                    )}
                  </div>
                  {isVip && (
                    <span
                      className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-amber-400 border border-white flex items-center justify-center shadow-2xs"
                      title="VIP Member"
                    >
                      <Crown size={8} className="fill-slate-950 text-slate-950" />
                    </span>
                  )}
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="w-9 h-9 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center shadow-xs transition-all active:scale-95"
                  aria-label="User Login"
                  title={t('nav.loginShort', 'Login')}
                >
                  <User size={17} />
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Navigation Bar (4 Tabs, hidden on iPad/Tablet md+ where top bar is visible) */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-xl border-t border-gray-200/80 shadow-[0_-6px_30px_rgba(0,0,0,0.08)] px-3 sm:px-6 pt-1.5 pb-[max(0.65rem,env(safe-area-inset-bottom))] transition-all select-none print:hidden"
      >
        <div className="max-w-md sm:max-w-xl md:max-w-2xl mx-auto grid grid-cols-4 items-center gap-1">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive =
              pathname === link.href ||
              (link.href !== '/' && pathname?.toLowerCase().startsWith(link.href.toLowerCase()));
            const isFillable = link.href === '/' || link.href === '/Contact';

            return (
              <Link
                key={link.href}
                href={link.href}
                style={{ whiteSpace: 'nowrap', wordBreak: 'keep-all' }}
                className={`group relative flex flex-col items-center justify-center py-1 px-1.5 rounded-2xl transition-all duration-300 ease-out active:scale-90 min-w-0 ${
                  isActive
                    ? 'text-emerald-700'
                    : 'text-gray-500 hover:text-emerald-600'
                }`}
              >
                {/* Top Active Indicator Bar */}
                <span
                  className={`absolute -top-1.5 h-1 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 transition-all duration-300 ${
                    isActive ? 'w-8 opacity-100 scale-x-100' : 'w-0 opacity-0 scale-x-0'
                  }`}
                />

                {/* Icon Pill with Click & Active Lift Effect */}
                <div
                  className={`relative flex items-center justify-center w-11 h-7 rounded-full transition-all duration-300 ease-out ${
                    isActive
                      ? 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-md shadow-emerald-600/25 -translate-y-0.5 scale-105'
                      : 'bg-transparent text-gray-500 group-hover:bg-emerald-50 group-hover:text-emerald-600 group-active:bg-emerald-100 group-active:scale-95'
                  }`}
                >
                  <Icon
                    size={18}
                    className={`shrink-0 transition-transform duration-300 ${
                      isActive
                        ? isFillable
                          ? 'fill-white/25 text-white stroke-[2.3]'
                          : 'text-white stroke-[2.4]'
                        : 'stroke-[1.9] group-hover:scale-110'
                    }`}
                  />
                </div>

                <span
                  className={`text-[10.5px] leading-tight mt-1 truncate max-w-full transition-all duration-200 ${
                    isActive ? 'font-extrabold text-emerald-700' : 'font-medium text-gray-500 group-hover:text-emerald-600'
                  }`}
                >
                  {link.name}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Personal Info Edit Modal */}
      <PersonalInfoModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        onOpenRewardsAction={() => {
          setIsProfileModalOpen(false);
          router.push('/account?tab=rewards-coupons');
        }}
      />
    </>
  );
}
