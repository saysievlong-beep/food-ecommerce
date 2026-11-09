'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  User,
  LogIn,
  LogOut,
  ShoppingBag,
  Receipt,
  Heart,
  Settings,
  MapPin,
  Phone,
  CheckCircle2,
  ChevronDown,
  Gift,
  ShieldCheck,
  Globe,
  Check,
  Search,
} from 'lucide-react';
import PersonalInfoModal from './PersonalInfoModal';
import RewardCouponModal from './RewardCouponModal';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [langSearch, setLangSearch] = useState('');
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isRewardModalOpen, setIsRewardModalOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const langMenuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  const { selectedCountry, setCountryLanguage, allCountries } = useLanguage();
  const { isLoggedIn, user, openLoginModal, logout } = useAuth();
  const { orders, totalCartCount } = useOrders();
  const displayName = user?.name || 'Alex Vance';
  const displayEmail = user?.email || 'alex.vance@example.com';
  const displayPhone = user?.phone || '+855 12 345 678';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setIsUserMenuOpen(false);
      }
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setIsLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const adminRoles = [
    'Super Admin',
    'Restaurant Manager',
    'Store Manager',
    'Kitchen Dispatcher',
    'Kitchen / Chef Staff',
    'Dispatch & Riders',
    'Inventory Controller',
    'Admin',
  ];
  const isAdmin = Boolean(isLoggedIn && user?.role && adminRoles.includes(user.role));

  const handleLogoutAction = () => {
    const wasAdmin = isAdmin;
    logout();
    setIsUserMenuOpen(false);
    setIsOpen(false);
    if (wasAdmin && (pathname?.startsWith('/admin') || pathname?.startsWith('/pos'))) {
      router.push('/');
    }
  };

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Food', href: '/Food' },
    { name: 'Blog', href: '/Blog' },
    { name: 'Contact', href: '/Contact' },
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
          {/* Flexible responsive header layout */}
          <div className="flex items-center justify-between h-16 gap-3 sm:gap-4">

            {/* Logo (Left aligned) */}
            <div className="flex items-center shrink-0">
              <Link
                href="/"
                className="text-xl sm:text-2xl font-black text-emerald-600 hover:text-emerald-700 transition-colors flex items-center gap-1.5 tracking-tight"
              >
                <span>TastyByte</span>
              </Link>
            </div>

            {/* Desktop & Tablet Navigation (Centered with Active Dot) */}
            <div className="hidden md:flex items-center justify-center space-x-5 lg:space-x-8 flex-1 px-2 lg:px-4">
              {navLinks.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== '/' && pathname?.toLowerCase().startsWith(link.href.toLowerCase()));

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`relative py-1 text-sm font-semibold transition-colors duration-200 flex flex-col items-center ${
                      isActive
                        ? 'text-emerald-600 font-bold'
                        : 'text-gray-700 hover:text-emerald-600'
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && (
                      <span className="absolute -bottom-1 h-1.5 w-1.5 rounded-full bg-emerald-600 animate-pulse" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Right: User Profile / Responsive Login Button & Mobile Actions */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0" ref={userMenuRef}>
              {/* Country & Language Selector (Replaces Admin Portal) */}
              <div className="relative" ref={langMenuRef}>
                <button
                  type="button"
                  onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                  className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full bg-white hover:bg-emerald-50/50 border border-gray-200 text-gray-800 text-xs font-semibold transition-all shadow-2xs hover:border-emerald-300 cursor-pointer"
                  title="Select Country & Language"
                  aria-label="Select Country and Language"
                >
                  <span className="text-sm sm:text-base leading-none">{selectedCountry.flag}</span>
                  <span className="font-bold text-gray-800 hidden md:inline text-xs">{selectedCountry.nativeName}</span>
                  <span className="font-bold text-gray-800 md:hidden text-xs">{selectedCountry.code.split('-')[0].toUpperCase()}</span>
                  <ChevronDown
                    size={13}
                    className={`text-gray-400 transition-transform duration-200 ${
                      isLangMenuOpen ? 'rotate-180 text-emerald-600' : ''
                    }`}
                  />
                </button>

                {/* Dropdown Menu */}
                {isLangMenuOpen && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 py-2 z-50 animate-fadeIn">
                    <div className="px-3.5 py-2 border-b border-gray-100 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-gray-800">
                        <Globe size={14} className="text-emerald-600" />
                        <span>Country &amp; Language</span>
                      </div>
                      <span className="text-[10px] text-gray-400 font-semibold uppercase">
                        {allCountries.length} Countries
                      </span>
                    </div>

                    {/* Instant Search Bar */}
                    <div className="p-2.5 border-b border-gray-100 bg-gray-50/70">
                      <div className="relative">
                        <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                          type="text"
                          value={langSearch}
                          onChange={(e) => setLangSearch(e.target.value)}
                          placeholder="Search country or language..."
                          className="w-full pl-7 pr-3 py-1 text-xs bg-white border border-gray-200 rounded-lg focus:border-emerald-500 focus:outline-none text-gray-800 placeholder:text-gray-400"
                        />
                      </div>
                    </div>

                    <div className="max-h-64 overflow-y-auto py-1 divide-y divide-gray-50">
                      {allCountries
                        .filter((c) => {
                          if (!langSearch.trim()) return true;
                          const q = langSearch.toLowerCase();
                          return (
                            c.country.toLowerCase().includes(q) ||
                            c.language.toLowerCase().includes(q) ||
                            c.nativeName.toLowerCase().includes(q) ||
                            (c.countryKh && c.countryKh.toLowerCase().includes(q)) ||
                            c.code.toLowerCase().includes(q) ||
                            c.currency.toLowerCase().includes(q)
                          );
                        })
                        .map((c) => {
                          const isSelected = selectedCountry.code === c.code;
                          return (
                            <button
                              key={c.code}
                              type="button"
                              onClick={() => {
                                setCountryLanguage(c.code);
                                setIsLangMenuOpen(false);
                                setLangSearch('');
                              }}
                              className={`w-full flex items-center justify-between px-3.5 py-2 text-xs transition-colors cursor-pointer text-left ${
                                isSelected
                                  ? 'bg-emerald-50/70 text-emerald-800 font-bold'
                                  : 'text-gray-700 hover:bg-gray-50'
                              }`}
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span className="text-lg leading-none shrink-0">{c.flag}</span>
                                <div className="min-w-0">
                                  <div className="text-xs font-bold leading-tight text-gray-900 truncate">
                                    {c.nativeName} <span className="text-[10px] text-gray-400 font-normal">({c.language})</span>
                                  </div>
                                  <div className="text-[10px] text-gray-500 leading-tight truncate">
                                    {c.country} · {c.currency} ({c.currencySymbol})
                                  </div>
                                </div>
                              </div>

                              {isSelected && (
                                <Check size={14} className="text-emerald-600 stroke-[2.5] shrink-0 ml-2" />
                              )}
                            </button>
                          );
                        })}
                    </div>
                  </div>
                )}
              </div>

              {isLoggedIn ? (
                <div className="relative">
                  {/* Desktop / Tablet User Button */}
                  <button
                    type="button"
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-800 transition-all cursor-pointer shadow-2xs"
                  >
                    <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shadow-xs">
                      {displayName.charAt(0).toUpperCase()}
                    </div>
                    <div className="text-left">
                      <div className="text-xs font-bold text-gray-900 leading-none">
                        {displayName}
                      </div>
                      <div className="text-[10px] text-emerald-700 font-semibold leading-none mt-0.5">
                        ⭐ {user?.role || 'Gold Member'}
                      </div>
                    </div>
                    <ChevronDown size={14} className="text-gray-500" />
                  </button>

                  {/* Mobile Small User Profile Button */}
                  <button
                    type="button"
                    onClick={() => setIsProfileModalOpen(true)}
                    className="sm:hidden p-2 rounded-xl text-emerald-600 bg-emerald-50 hover:bg-emerald-100 transition-colors"
                    aria-label="User Profile"
                  >
                    <User size={18} />
                  </button>

                  {/* User Dropdown Menu */}
                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50 animate-fadeIn">
                      <div className="px-4 py-2.5 border-b border-gray-100">
                        <p className="text-xs font-bold text-gray-900">{displayName}</p>
                        <p className="text-[11px] text-gray-500 truncate">{displayEmail}</p>
                        {displayPhone && (
                          <p className="text-[11px] text-emerald-700 font-medium flex items-center gap-1 mt-0.5">
                            <Phone size={11} />
                            <span>{displayPhone}</span>
                          </p>
                        )}
                      </div>

                      <div className="py-1">
                        <button
                          type="button"
                          onClick={() => {
                            setIsUserMenuOpen(false);
                            setIsProfileModalOpen(true);
                          }}
                          className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors text-left cursor-pointer"
                        >
                          <User size={14} className="text-emerald-600" />
                          <span>Personal Info &amp; Profile</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setIsUserMenuOpen(false);
                            setIsRewardModalOpen(true);
                          }}
                          className="w-full flex items-center justify-between px-4 py-2 text-xs font-medium text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors text-left cursor-pointer"
                        >
                          <span className="flex items-center gap-2.5">
                            <Gift size={14} className="text-amber-500" />
                            <span>Rewards &amp; Coupons</span>
                          </span>
                          <span className="text-[10px] bg-amber-100 text-amber-900 border border-amber-200 px-1.5 py-0.5 rounded-full font-black">
                            {user?.rewardPoints || 0} pts
                          </span>
                        </button>

                        <Link
                          href="/Orders"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center justify-between px-4 py-2 text-xs font-semibold text-gray-800 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                        >
                          <span className="flex items-center gap-2.5">
                            <Receipt size={14} className="text-emerald-600" />
                            <span>My Orders &amp; Bills</span>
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
                          <span>Food Menu &amp; Cart</span>
                        </Link>

                        {/* Admin panel link strictly reserved for Admin accounts */}
                        {isAdmin && (
                          <Link
                            href="/admin"
                            onClick={() => setIsUserMenuOpen(false)}
                            className="flex items-center gap-2.5 px-4 py-2 text-xs font-bold text-emerald-800 bg-emerald-50/70 hover:bg-emerald-100/80 transition-colors rounded-xl mx-2 my-1 border border-emerald-200/60"
                          >
                            <ShieldCheck size={14} className="text-emerald-700" />
                            <span>Admin &amp; Kitchen Panel</span>
                          </Link>
                        )}
                      </div>

                      <div className="border-t border-gray-100 pt-1">
                        <button
                          type="button"
                          onClick={handleLogoutAction}
                          className="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 transition-colors text-left cursor-pointer"
                        >
                          <LogOut size={14} />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                /* Responsive Pill Button - matching user screenshot exactly! */
                <button
                  type="button"
                  onClick={() => openLoginModal('Sign in to your TastyByte account to order food.')}
                  className="flex items-center gap-1.5 sm:gap-2 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-xs px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border-2 border-slate-900 shadow-xs transition-all active:scale-95 cursor-pointer whitespace-nowrap"
                  aria-label="User Login"
                >
                  <User size={14} className="shrink-0 stroke-[2.5]" />
                  <span className="hidden min-[420px]:inline">Login / Sign In</span>
                  <span className="min-[420px]:hidden">Sign In</span>
                </button>
              )}

              {/* Mobile Hamburger Menu button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                type="button"
                className="md:hidden p-2 rounded-xl text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 focus:outline-none transition-colors cursor-pointer"
                aria-label="Toggle menu"
              >
                <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
                  {isOpen ? (
                    <path fillRule="evenodd" clipRule="evenodd" d="M18.3 5.71a1 1 0 00-1.42 0L12 10.59 7.12 5.7a1 1 0 00-1.41 1.42L10.59 12l-4.88 4.88a1 1 0 101.41 1.42L12 13.41l4.88 4.89a1 1 0 001.42-1.42L13.41 12l4.89-4.88a1 1 0 000-1.41z" />
                  ) : (
                    <path fillRule="evenodd" d="M4 5h16a1 1 0 010 2H4a1 1 0 110-2zm0 6h16a1 1 0 010 2H4a1 1 0 010-2zm0 6h16a1 1 0 010 2H4a1 1 0 010-2z" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-gray-100 px-4 pt-2 pb-4 space-y-2 text-center shadow-lg">
            {/* User status in mobile drawer */}
            <div className="p-3 bg-emerald-50 rounded-2xl flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shrink-0">
                  {isLoggedIn ? displayName.charAt(0).toUpperCase() : <User size={16} />}
                </div>
                <div className="text-left truncate">
                  <div className="text-xs font-bold text-gray-900 truncate">
                    {isLoggedIn ? displayName : 'Guest User'}
                  </div>
                  <div className="text-[10px] text-emerald-700 font-semibold truncate">
                    {isLoggedIn ? `${user?.phone || user?.role || 'Personal Info'}` : 'Sign in to order food'}
                  </div>
                </div>
              </div>

              {!isLoggedIn ? (
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    openLoginModal('Sign in to your TastyByte account to order food.');
                  }}
                  className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3 py-1.5 rounded-full border-2 border-slate-900 shadow-xs cursor-pointer active:scale-95 transition-all shrink-0"
                >
                  <User size={13} className="stroke-[2.5]" />
                  <span>Login / Sign In</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    setIsProfileModalOpen(true);
                  }}
                  className="text-xs font-bold text-emerald-700 bg-white px-3 py-1.5 rounded-xl border border-emerald-200 cursor-pointer shrink-0"
                >
                  Edit Profile
                </button>
              )}
            </div>

            {/* Mobile Rewards Shortcut */}
            {isLoggedIn && (
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  setIsRewardModalOpen(true);
                }}
                className="w-full flex items-center justify-between p-2.5 bg-gradient-to-r from-amber-50 to-emerald-50 border border-amber-200/80 rounded-xl text-xs font-bold text-gray-800 cursor-pointer shadow-2xs"
              >
                <span className="flex items-center gap-2 text-emerald-950">
                  <Gift size={15} className="text-amber-500" />
                  <span>Rewards &amp; Coupons Hub</span>
                </span>
                <span className="bg-amber-400 text-gray-950 text-[10.5px] font-black px-2 py-0.5 rounded-full">
                  {user?.rewardPoints || 0} pts
                </span>
              </button>
            )}

            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== '/' && pathname?.toLowerCase().startsWith(link.href.toLowerCase()));

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-emerald-50 text-emerald-700 font-bold'
                      : 'text-gray-700 hover:text-emerald-600 hover:bg-gray-50'
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 animate-pulse" />
                  )}
                </Link>
              );
            })}

            {/* Mobile Order Menu Shortcut */}
            <Link
              href="/Orders"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-bold bg-emerald-600 text-white shadow-xs"
            >
              <span className="flex items-center gap-2">
                <Receipt size={16} />
                <span>My Order Menu &amp; Bills</span>
              </span>
              <span className="bg-amber-400 text-gray-950 text-xs px-2 py-0.5 rounded-full font-black">
                {totalCartCount > 0 ? `${totalCartCount} in cart` : `${orders.length} orders`}
              </span>
            </Link>

            {/* Mobile Country & Language Selector */}
            <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <span className="flex items-center gap-1.5 text-xs font-bold text-gray-700">
                  <Globe size={14} className="text-emerald-600" />
                  <span>Country &amp; Language</span>
                </span>
                <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                  {selectedCountry.flag} {selectedCountry.nativeName}
                </span>
              </div>
              <div className="relative mb-2">
                <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={langSearch}
                  onChange={(e) => setLangSearch(e.target.value)}
                  placeholder="Search countries..."
                  className="w-full pl-7 pr-3 py-1 text-xs bg-white border border-gray-200 rounded-lg focus:border-emerald-500 focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-1.5 max-h-48 overflow-y-auto">
                {allCountries
                  .filter((c) => {
                    if (!langSearch.trim()) return true;
                    const q = langSearch.toLowerCase();
                    return (
                      c.country.toLowerCase().includes(q) ||
                      c.language.toLowerCase().includes(q) ||
                      c.nativeName.toLowerCase().includes(q) ||
                      (c.countryKh && c.countryKh.toLowerCase().includes(q)) ||
                      c.code.toLowerCase().includes(q)
                    );
                  })
                  .map((c) => (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => setCountryLanguage(c.code)}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold flex items-center gap-1.5 text-left transition-colors cursor-pointer ${
                        selectedCountry.code === c.code
                          ? 'bg-emerald-600 text-white font-bold'
                          : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-100'
                      }`}
                    >
                      <span className="text-sm shrink-0">{c.flag}</span>
                      <span className="truncate">{c.nativeName}</span>
                    </button>
                  ))}
              </div>
            </div>

            {/* Mobile Sign Out Button */}
            {isLoggedIn && (
              <button
                type="button"
                onClick={handleLogoutAction}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 border border-rose-200/60 transition-colors cursor-pointer"
              >
                <LogOut size={14} />
                <span>Sign Out ({displayName})</span>
              </button>
            )}
          </div>
        )}
      </nav>

      {/* Personal Info Edit Modal */}
      <PersonalInfoModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        onOpenRewardsAction={() => setIsRewardModalOpen(true)}
      />

      {/* Rewards & Coupons Hub Modal (Pure Rewards & Coupons data) */}
      <RewardCouponModal
        isOpen={isRewardModalOpen}
        onClose={() => setIsRewardModalOpen(false)}
      />
    </>
  );
}