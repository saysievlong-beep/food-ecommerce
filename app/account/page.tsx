'use client';

import React, { useState, useEffect, Suspense, useRef, useMemo } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  ChevronRight,
  CheckCircle2,
  X,
  Upload,
  FolderOpen,
  Trash2,
  AlertCircle,
  Link2,
  Copy,
  Check,
  UserCircle,
  Edit2,
  Save,
  Phone,
  ReceiptText,
  Tag,
  Calendar,
  CreditCard,
  ArrowUpRight,
  ShoppingBag,
  Percent,
  FileText,
  Gift,
  Coins,
  Sparkles,
  Ticket,
  ArrowRight,
  Clock,
  Award,
  Zap,
  Flame,
  LogOut,
  Crown,
} from 'lucide-react';
import { useAuth, REWARD_COUPON_TIERS, CouponTier } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { useLanguage } from '../context/LanguageContext';
import Footer from '../components/Footer';
import PhoneInputField from './PhoneInputField';

const TIER_TRANSLATIONS_KH: Record<
  string,
  { title: string; description: string; badge: string }
> = {
  'tier-20': {
    title: 'បញ្ចុះតម្លៃ ២០% Feast Saver',
    description: 'បញ្ចុះតម្លៃ ២០% លើរាល់ការកុម្ម៉ង់ម្ហូប។ ប្រើពិន្ទុ ១៥០ ដើម្បីប្ដូរ!',
    badge: 'ពេញនិយម',
  },
  'tier-30': {
    title: 'បញ្ចុះតម្លៃ ៣០% Chef Choice',
    description: 'សន្សំ ៣០% លើម្ហូបដ៏ឈ្ងុយឆ្ងាញ់របស់អ្នក។ ប្រើពិន្ទុ ២០០ ដើម្បីប្ដូរ។',
    badge: 'សន្សំសំចៃ',
  },
  'tier-40': {
    title: 'បញ្ចុះតម្លៃ ៤០% Gourmet Deluxe',
    description: 'រីករាយជាមួយការបញ្ចុះតម្លៃ ៤០% លើកន្ត្រកទំនិញទាំងមូល។ ប្រើពិន្ទុ ៣០០ ដើម្បីប្ដូរ។',
    badge: 'តម្លៃល្អបំផុត',
  },
  'tier-50': {
    title: 'បញ្ចុះតម្លៃ ៥០% VIP Half-Price',
    description: 'ការបញ្ចុះតម្លៃយ៉ាងច្រើន ៥០% លើគ្រប់មុខម្ហូប! ប្រើពិន្ទុ ៤០០ ដើម្បីប្ដូរ។',
    badge: 'សម្រាប់ VIP',
  },
  'tier-70': {
    title: 'បញ្ចុះតម្លៃ ៧០% Grand Master Feast',
    description: 'រង្វាន់ធំបញ្ចុះតម្លៃ ៧០%! ប្រើពិន្ទុ ៥០០ ដើម្បីប្ដូរ។',
    badge: 'ប្រូម៉ូសិនពិសេស',
  },
};



// Google Official 4-color SVG Icon
function GoogleIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      />
    </svg>
  );
}

// Format date of birth nicely to "January 1, 1987"
function formatDisplayDate(dateStr?: string) {
  if (!dateStr) return 'January 1, 1987';
  if (dateStr.includes('-')) {
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      const year = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10) - 1;
      const day = parseInt(parts[2], 10);
      const d = new Date(year, month, day);
      if (!isNaN(d.getTime())) {
        return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
      }
    }
  }
  return dateStr;
}

// Helper to format country address with flag
function formatAddressWithFlag(address?: string) {
  const addr = address || 'California - United States';
  if (addr.startsWith('🇺🇸') || addr.startsWith('🇰🇭') || addr.startsWith('🇬🇧') || addr.startsWith('🇨🇦')) {
    return addr;
  }
  if (
    addr.toLowerCase().includes('united states') ||
    addr.toLowerCase().includes('california') ||
    addr.toLowerCase().includes('usa')
  ) {
    return `🇺🇸 ${addr}`;
  }
  if (addr.toLowerCase().includes('cambodia') || addr.toLowerCase().includes('phnom penh')) {
    return `🇰🇭 ${addr}`;
  }
  return `🇺🇸 ${addr}`;
}

type TabType =
  | 'home'
  | 'personal-info'
  | 'security'
  | 'people-sharing'
  | 'payments'
  | 'rewards-coupons'
  | 'about';

type EditingField =
  | 'photo'
  | 'name'
  | 'birthday'
  | 'gender'
  | 'nationality'
  | 'password'
  | 'phone'
  | 'address'
  | null;

// Helper to resize and compress user image from folder/gallery for crisp rendering and safe storage
function processAvatarFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Please choose an image file (e.g. JPG, PNG, WEBP, or GIF).'));
      return;
    }

    const reader = new FileReader();
    reader.onload = (readerEvent) => {
      const img = new Image();
      img.onload = () => {
        const MAX_DIM = 400; // 400x400 maintains sharpness while keeping base64 under 50KB
        let { width, height } = img;

        if (width > height) {
          if (width > MAX_DIM) {
            height = Math.round((height * MAX_DIM) / width);
            width = MAX_DIM;
          }
        } else {
          if (height > MAX_DIM) {
            width = Math.round((width * MAX_DIM) / height);
            height = MAX_DIM;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(readerEvent.target?.result as string);
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
        resolve(dataUrl);
      };
      img.onerror = () => reject(new Error('Unable to decode the image file. Please try another image.'));
      img.src = readerEvent.target?.result as string;
    };
    reader.onerror = () => reject(new Error('Failed to read the file from your computer.'));
    reader.readAsDataURL(file);
  });
}

function AccountPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialTab = (searchParams.get('tab') as TabType) || 'personal-info';

  const { isLoggedIn, user, isVip, openVipModal, updateUserProfile, logout, redeemCouponWithPoints, getNewUserCouponStatus } = useAuth();
  const { orders, totalOrderPayment, activeOrders } = useOrders();
  const { t, isKhmer, language } = useLanguage();

  const [activeTab, setActiveTab] = useState<TabType>(initialTab);
  const [editingField, setEditingField] = useState<EditingField>(null);
  const [successToast, setSuccessToast] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [redeemToast, setRedeemToast] = useState<string | null>(null);

  // Sync active tab whenever URL searchParam changes (e.g. from /account?tab=rewards-coupons)
  useEffect(() => {
    const tabParam = searchParams.get('tab') as TabType;
    if (tabParam && ['personal-info', 'payments', 'rewards-coupons'].includes(tabParam)) {
      setActiveTab(tabParam);
      if (tabParam === 'rewards-coupons' && typeof window !== 'undefined') {
        setTimeout(() => {
          const el = document.getElementById('active-vouchers');
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 150);
      }
    }
  }, [searchParams]);

  const couponStatus = getNewUserCouponStatus ? getNewUserCouponStatus() : {
    isValid: false,
    remainingText: '',
    isExpired: false,
    isUsed: false,
    coupon: null,
    remainingDays: 0,
    remainingHours: 0,
  };



  const handleApplyAndOrder = (code: string) => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('pending_promo_code', code);
      if (navigator.clipboard) {
        navigator.clipboard.writeText(code);
      }
    }
    setCopiedCode(code);
    setRedeemToast(`Coupon "${code}" activated! Redirecting to food menu...`);
    setTimeout(() => {
      router.push(`/Food?coupon=${code}`);
    }, 700);
  };

  // Payments tab: Order bills view & 3-list filter state ("all" | "discount" | "non-discount")
  const [showOrderBills, setShowOrderBills] = useState<boolean>(false);
  const [orderBillFilter, setOrderBillFilter] = useState<'all' | 'discount' | 'non-discount'>('all');

  const discountOrders = useMemo(() => {
    return orders.filter((o) => {
      const discountAmount = o.bill?.discountAmount || 0;
      const discountPercent = o.bill?.discountPercent || 0;
      const promo = o.bill?.promoApplied;
      return discountAmount > 0 || discountPercent > 0 || Boolean(promo && promo.trim() !== '');
    });
  }, [orders]);

  const nonDiscountOrders = useMemo(() => {
    return orders.filter((o) => {
      const discountAmount = o.bill?.discountAmount || 0;
      const discountPercent = o.bill?.discountPercent || 0;
      const promo = o.bill?.promoApplied;
      return !discountAmount && !discountPercent && (!promo || promo.trim() === '');
    });
  }, [orders]);

  const displayedOrders = useMemo(() => {
    if (orderBillFilter === 'discount') return discountOrders;
    if (orderBillFilter === 'non-discount') return nonDiscountOrders;
    return orders;
  }, [orderBillFilter, discountOrders, nonDiscountOrders, orders]);

  const handleCopyCode = (code: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(code);
    }
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  const handleRedeemTier = (tier: CouponTier) => {
    if (!redeemCouponWithPoints) return;
    const res = redeemCouponWithPoints(tier);
    if (res.success) {
      setRedeemToast(res.message);
      setTimeout(() => setRedeemToast(null), 4000);
    } else {
      alert(res.message);
    }
  };



  // Form values for editing (Synced with active user profile)
  const [formName, setFormName] = useState(user?.name || '');
  const [formBirthday, setFormBirthday] = useState(user?.birthday || '');
  const [formGender, setFormGender] = useState(user?.gender || '');
  const [formNationality, setFormNationality] = useState(user?.nationality || '');
  const [formPhone, setFormPhone] = useState(user?.phone || '');
  const [formAddress, setFormAddress] = useState(user?.address || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [selectedAvatarUrl, setSelectedAvatarUrl] = useState(
    user?.avatar && user.avatar !== '/image/emily-avatar.jpg' ? user.avatar : ''
  );
  const [isEditingPersonalInfo, setIsEditingPersonalInfo] = useState<boolean>(false);

  // Photo upload from folder / gallery state
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [avatarError, setAvatarError] = useState<string | null>(null);
  const [isProcessingAvatar, setIsProcessingAvatar] = useState(false);

  // Sync avatar editing state when photo modal opens
  useEffect(() => {
    if (editingField === 'photo') {
      setSelectedAvatarUrl(user?.avatar || '');
      setAvatarError(null);
      setIsDragging(false);
      setIsProcessingAvatar(false);
    }
  }, [editingField, user]);

  const handleAvatarFile = async (file: File) => {
    setAvatarError(null);
    setIsProcessingAvatar(true);
    try {
      const dataUrl = await processAvatarFile(file);
      setSelectedAvatarUrl(dataUrl);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to process image';
      setAvatarError(msg);
    } finally {
      setIsProcessingAvatar(false);
    }
  };

  const onFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleAvatarFile(file);
    }
    e.target.value = '';
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleAvatarFile(file);
    }
  };

  // Redirect if not logged in
  useEffect(() => {
    if (!isLoggedIn) {
      router.push('/login?redirect=/account');
    }
  }, [isLoggedIn, router]);

  // Sync activeTab whenever URL searchParams (?tab=...) changes
  useEffect(() => {
    const tabParam = searchParams.get('tab') as TabType;
    if (tabParam) {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  // Sync state when user profile updates
  useEffect(() => {
    if (user) {
      setFormName(user.name || '');
      setFormBirthday(user.birthday || '');
      setFormGender(user.gender || '');
      setFormNationality(user.nationality || '');
      setFormPhone(user.phone || '');
      setFormAddress(user.address || '');
      setSelectedAvatarUrl(
        user.avatar && user.avatar !== '/image/emily-avatar.jpg' ? user.avatar : ''
      );
    }
  }, [user]);

  const handleSaveField = (field: EditingField) => {
    if (!field) return;

    if (field === 'name') {
      if (!formName.trim()) return;
      updateUserProfile({ name: formName.trim() });
      setSuccessToast('Name updated successfully');
    } else if (field === 'birthday') {
      updateUserProfile({ birthday: formBirthday });
      setSuccessToast('Birthday updated successfully');
    } else if (field === 'gender') {
      updateUserProfile({ gender: formGender });
      setSuccessToast('Gender preference updated');
    } else if (field === 'nationality') {
      updateUserProfile({ nationality: formNationality.trim() });
      setSuccessToast('Nationality updated successfully');
    } else if (field === 'phone') {
      updateUserProfile({ phone: formPhone.trim() });
      setSuccessToast('Phone number updated successfully');
    } else if (field === 'address') {
      updateUserProfile({ address: formAddress.trim() });
      setSuccessToast('Address updated successfully');
    } else if (field === 'photo') {
      updateUserProfile({ avatar: selectedAvatarUrl });
      setSuccessToast('Profile photo updated successfully');
    } else if (field === 'password') {
      if (newPassword.length < 6) {
        alert('New password must be at least 6 characters long.');
        return;
      }
      setSuccessToast('Password changed successfully');
      setCurrentPassword('');
      setNewPassword('');
    }

    setEditingField(null);
    setTimeout(() => setSuccessToast(null), 3000);
  };

  const handleSaveAllPersonalInfo = () => {
    if (!formName.trim()) {
      alert('Full name cannot be empty.');
      return;
    }
    updateUserProfile({
      name: formName.trim(),
      birthday: formBirthday,
      gender: formGender,
      nationality: formNationality.trim(),
      address: formAddress.trim(),
      phone: formPhone.trim(),
    });
    setIsEditingPersonalInfo(false);
    setSuccessToast('Personal details updated successfully');
    setTimeout(() => setSuccessToast(null), 3000);
  };

  const handleCancelPersonalInfo = () => {
    if (user) {
      setFormName(user.name || '');
      setFormBirthday(user.birthday || '');
      setFormGender(user.gender || '');
      setFormNationality(user.nationality || '');
      setFormPhone(user.phone || '');
      setFormAddress(user.address || '');
    }
    setIsEditingPersonalInfo(false);
  };

  const displayName = user?.name || 'User';
  const displayEmail = user?.email || '';
  const displayPhone = user?.phone || 'Not provided';
  const displayBirthday = user?.birthday ? formatDisplayDate(user.birthday) : 'Not set';
  const displayGender = user?.gender || 'Not specified';
  const displayNationality = user?.nationality || 'Not specified';
  const displayAddress = user?.address || 'Not set';
  const displayAvatar =
    user?.avatar && user.avatar !== '/image/emily-avatar.jpg' ? user.avatar : '';

  const avatarLetter = (displayName || 'U').charAt(0).toUpperCase();

  return (
    <div className="min-h-screen bg-slate-50 text-gray-800 flex flex-col font-sans antialiased relative">

      {/* TASTYBYTE ACCOUNT TOP NAVIGATION BAR */}
      <header className="sticky top-0 z-30 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 px-3.5 sm:px-6 h-14 sm:h-16 flex items-center shadow-xs">
        <div className="max-w-[1280px] w-full mx-auto flex items-center justify-between">
          {/* Left: Brand Identity like Google Account */}
          <div className="flex items-center gap-4 sm:gap-6">
            <Link
              href="/"
              className="flex items-center gap-2 group hover:opacity-90 transition-opacity"
              title="Return to TastyByte Store"
            >
              <img
                src="/image/logo.png"
                alt="TastyByte"
                className="h-8 sm:h-9 w-auto object-contain"
              />
              <span className="text-base sm:text-[17px] font-normal tracking-tight text-[#202124]">
                {isKhmer ? 'គណនី' : 'Account'}
              </span>
            </Link>

            {/* Quick link back to store */}
            <Link
              href="/"
              className="hidden sm:inline-flex items-center text-xs font-semibold text-emerald-700 hover:text-emerald-800 bg-emerald-50 hover:bg-emerald-100/80 px-3.5 py-1.5 rounded-full border border-emerald-200/60 transition-all"
            >
              <span>{isKhmer ? 'ត្រឡប់ទៅហាងម្ហូប' : 'Back to Food Store'}</span>
            </Link>
          </div>

          {/* Right: Help text link + Profile Avatar */}
          <div className="flex items-center gap-3">
            <Link
              href="/Contact"
              className="px-3 py-1.5 text-xs font-medium text-gray-600 hover:text-[#202124] hover:bg-[#f1f3f4] rounded-full transition-colors"
              title="Help & Support"
            >
              {isKhmer ? 'ជំនួយ' : 'Help'}
            </Link>

            {/* User Profile Pill / Avatar Button */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('personal-info')}
                className="w-8.5 h-8.5 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center text-sm ring-2 ring-emerald-500/20 hover:ring-emerald-500/50 transition-all shadow-xs cursor-pointer"
                title={displayName}
              >
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    alt={displayName}
                    className="w-full h-full object-cover rounded-full"
                  />
                ) : (
                  <span>{avatarLetter}</span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Global Success Notification Toast */}
      {successToast && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-[#202124] text-white px-5 py-3 rounded-xl shadow-xl text-xs font-medium animate-slideUp">
          <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
          <span>{successToast}</span>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MAIN LAYOUT: LEFT SIDEBAR + RIGHT CONTENT CONTAINER */}
      {/* ========================================================================= */}
      <div className="flex-1 max-w-[1280px] w-full mx-auto flex flex-col md:flex-row px-3.5 sm:px-6 md:px-8">

        {/* LEFT SIDEBAR (TastyByte Brand Account Navigation) */}
        <aside className="w-full md:w-72 shrink-0 py-3 sm:py-6 md:pr-4 md:sticky md:top-16 md:self-start md:max-h-[calc(100vh-4rem)] md:overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-white border border-gray-200 p-3 sm:p-5 shadow-sm text-gray-800 flex flex-col justify-between">
            <div className="relative z-10">
              {/* User mini summary badge */}
              <div className="flex items-center gap-2.5 sm:gap-3 p-2.5 sm:p-3 mb-3 sm:mb-4 rounded-xl sm:rounded-2xl bg-gray-50 border border-gray-200">
                <button
                  type="button"
                  onClick={() => setEditingField('photo')}
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center shrink-0 shadow-xs overflow-hidden cursor-pointer hover:ring-2 hover:ring-emerald-500 transition-all"
                  title={isKhmer ? 'ប្តូររូបថត' : 'Change photo'}
                >
                  {user?.avatar ? (
                    <img src={user.avatar} alt={displayName} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-sm sm:text-base">{avatarLetter}</span>
                  )}
                </button>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-gray-900 truncate">{displayName}</p>
                  <div className="mt-0.5 flex items-center gap-1.5 flex-wrap">
                    {isVip ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-black text-amber-800 bg-amber-100 border border-amber-300 px-1.5 py-0.5 rounded-full">
                        <Crown size={10} className="fill-amber-600 text-amber-600" />
                        <span>{isKhmer ? 'សមាជិក VIP' : 'VIP Member'}</span>
                      </span>
                    ) : (
                      <>
                        <span className="text-[10px] text-emerald-700 font-semibold">
                          {isKhmer ? 'សមាជិកធម្មតា' : 'Normal Member'}
                        </span>
                        <button
                          type="button"
                          onClick={openVipModal}
                          className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-black text-[9px] shadow-2xs hover:brightness-105 cursor-pointer"
                        >
                          <Crown size={9} className="fill-slate-950" />
                          <span>{isKhmer ? 'ដំឡើង VIP' : 'Get VIP'}</span>
                        </button>
                      </>
                    )}
                  </div>
                  {/* Quick points pill */}
                  <button
                    type="button"
                    onClick={() => setActiveTab('rewards-coupons')}
                    className="mt-0.5 sm:mt-1 inline-flex items-center px-2 py-0.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-[10px] font-bold text-emerald-800 transition-colors cursor-pointer"
                  >
                    <span>{user?.rewardPoints ?? 0} {isKhmer ? 'ពិន្ទុ' : 'pts'}</span>
                  </button>
                </div>

                {/* Mobile Quick Sign Out Button */}
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    router.push('/login');
                  }}
                  className="md:hidden flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold text-rose-600 hover:text-white bg-rose-50 hover:bg-rose-600 border border-rose-200 transition-colors cursor-pointer shrink-0"
                  title={isKhmer ? 'ចាកចេញ' : 'Sign Out'}
                >
                  <LogOut size={13} />
                  <span>{isKhmer ? 'ចាកចេញ' : 'Sign Out'}</span>
                </button>
              </div>

              {/* Navigation list: Horizontal scrollable pills on mobile, full-width vertical list on desktop */}
              <nav className="flex md:flex-col overflow-x-auto md:overflow-visible gap-1.5 scrollbar-none pb-1 md:pb-0 -mx-0.5 px-0.5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                {/* 1. Personal info */}
                <button
                  type="button"
                  onClick={() => setActiveTab('personal-info')}
                  className={`w-auto md:w-full shrink-0 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer text-left ${activeTab === 'personal-info'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-gray-700 hover:text-white hover:bg-emerald-600'
                    }`}
                >
                  {isKhmer ? 'ព័ត៌មានផ្ទាល់ខ្លួន' : 'Personal info'}
                </button>

                {/* 5. Payments & subscriptions */}
                <button
                  type="button"
                  onClick={() => setActiveTab('payments')}
                  className={`w-auto md:w-full shrink-0 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer text-left ${activeTab === 'payments'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-gray-700 hover:text-white hover:bg-emerald-600'
                    }`}
                >
                  {isKhmer ? 'ការទូទាត់ & វិក្កយបត្រ' : 'Payments & subscriptions'}
                </button>

                {/* 6. Coupons & Rewards */}
                <button
                  type="button"
                  onClick={() => setActiveTab('rewards-coupons')}
                  className={`w-auto md:w-full shrink-0 flex items-center gap-2 justify-between px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-150 cursor-pointer text-left ${activeTab === 'rewards-coupons'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-gray-700 hover:text-white hover:bg-emerald-600'
                    }`}
                >
                  <span>{isKhmer ? 'ប័ណ្ណបញ្ចុះតម្លៃ & រង្វាន់' : 'Coupons & Rewards'}</span>
                  {user?.rewardPoints !== undefined && (
                    <span
                      className={`text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded-full transition-colors ${activeTab === 'rewards-coupons'
                          ? 'bg-white text-emerald-800'
                          : 'bg-emerald-50 text-emerald-800'
                        }`}
                    >
                      {user.rewardPoints} {isKhmer ? 'ពិន្ទុ' : 'pts'}
                    </span>
                  )}
                </button>

              </nav>
            </div>

            {/* Bottom Section: Sign Out (Desktop only; on mobile the Sign Out button is in the user badge above) */}
            <div className="relative z-10 hidden md:flex flex-col gap-3 mt-5 pt-3 border-t border-gray-100">
              {/* Sign Out */}
              <button
                type="button"
                onClick={() => {
                  logout();
                  router.push('/login');
                }}
                className="w-full py-2.5 px-3 rounded-xl text-xs font-semibold text-rose-600 hover:text-white bg-rose-50 hover:bg-rose-600 border border-rose-200 transition-colors cursor-pointer text-center flex items-center justify-center gap-2"
              >
                <LogOut size={14} />
                <span>{isKhmer ? 'ចាកចេញ' : 'Sign Out'}</span>
              </button>
            </div>
          </div>
        </aside>

        {/* RIGHT CONTENT PANEL */}
        <main className="flex-1 py-4 sm:py-6 md:py-10 px-0 sm:px-2 md:px-6 lg:px-8 max-w-4xl min-w-0 w-full">

          {/* ================================================================= */}
          {/* VIEW 1: PERSONAL INFO (Matches User Screenshot Exactly) */}
          {/* ================================================================= */}
          {activeTab === 'personal-info' && (
            <div className="space-y-6 sm:space-y-7 animate-fadeIn">

              {/* TOP BREADCRUMB (Matches screenshot: My Account / Profile) */}
              <nav className="flex items-center gap-2 text-sm text-slate-500">
                <span className="text-slate-500 font-medium">
                  {isKhmer ? 'គណនីរបស់ខ្ញុំ' : 'My Account'}
                </span>
                <span className="text-slate-300 font-light">/</span>
                <span className="inline-flex items-center gap-1.5 text-slate-800 font-semibold">
                  <UserCircle className="w-4 h-4 text-slate-700" />
                  {isKhmer ? 'ប្រវត្តិរូប' : 'Profile'}
                </span>
              </nav>

              {/* USER PROFILE HEADER (Avatar + Verified Name + Email with subtle grid) */}
              <div className="relative pt-2 pb-2">
                {/* Subtle checkered grid texture from the reference image */}
                <div
                  className="absolute -top-3 -left-6 -right-6 bottom-0 opacity-40 pointer-events-none"
                  style={{
                    backgroundImage: `
                      linear-gradient(to right, #e2e8f0 1px, transparent 1px),
                      linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)
                    `,
                    backgroundSize: '40px 40px',
                    maskImage: 'radial-gradient(ellipse 90% 80% at 20% 40%, black 40%, transparent 95%)',
                    WebkitMaskImage: 'radial-gradient(ellipse 90% 80% at 20% 40%, black 40%, transparent 95%)',
                  }}
                />

                <div className="relative z-10 flex flex-col items-start">
                  {/* Avatar with click-to-edit photo */}
                  <div
                    onClick={() => setEditingField('photo')}
                    className="relative group cursor-pointer inline-block"
                    title="Click to update profile photo"
                  >
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden shadow-xs border-2 border-white ring-1 ring-slate-200/90 bg-teal-600">
                      {displayAvatar ? (
                        <img
                          src={displayAvatar}
                          alt={displayName}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <span className="w-full h-full flex items-center justify-center text-white text-2xl font-bold bg-emerald-600">
                          {avatarLetter}
                        </span>
                      )}
                    </div>
                    {/* Hover indicator */}
                    <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-[11px] font-semibold">
                      {isKhmer ? 'ផ្លាស់ប្តូរ' : 'Change'}
                    </div>
                  </div>

                  {/* User Full Name */}
                  <div className="mt-3.5 flex items-center gap-2">
                    <h1 className="text-2xl sm:text-[28px] font-bold text-slate-900 tracking-tight">
                      {displayName}
                    </h1>
                  </div>

                  {/* Email & Phone Details from created profile */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1">
                    <p className="text-slate-500 text-sm font-normal">
                      {displayEmail}
                    </p>
                    {user?.phone && (
                      <>
                        <span className="text-slate-300 hidden sm:inline">•</span>
                        <p className="text-emerald-700 text-xs sm:text-sm font-medium flex items-center gap-1.5 font-mono">
                          <Phone size={13} className="text-emerald-600 shrink-0" />
                          <span>{user.phone}</span>
                        </p>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* CARD 1: PERSONAL DETAILS (With Edit / Save toggle button) */}
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-visible">
                <div className="px-6 sm:px-7 pt-5 pb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <h2 className="text-base sm:text-[17px] font-bold text-slate-900 tracking-tight">
                      {isKhmer ? 'ព័ត៌មានផ្ទាល់ខ្លួន' : 'Personal details'}
                    </h2>
                    {isEditingPersonalInfo && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold border border-emerald-200/60 animate-pulse">
                        {isKhmer ? 'កំពុងកែសម្រួល' : 'Editing Mode'}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {isEditingPersonalInfo && (
                      <button
                        type="button"
                        onClick={handleCancelPersonalInfo}
                        className="px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                      >
                        {isKhmer ? 'បោះបង់' : 'Cancel'}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        if (isEditingPersonalInfo) {
                          handleSaveAllPersonalInfo();
                        } else {
                          setIsEditingPersonalInfo(true);
                        }
                      }}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer shadow-2xs active:scale-95 ${isEditingPersonalInfo
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white ring-2 ring-emerald-500/20'
                        : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                        }`}
                      title={isEditingPersonalInfo ? (isKhmer ? 'រក្សាទុកការផ្លាស់ប្តូរ' : 'Save changes to profile') : (isKhmer ? 'កែសម្រួលព័ត៌មាន' : 'Edit personal information')}
                    >
                      {isEditingPersonalInfo ? (
                        <>
                          <Check size={14} />
                          <span>{isKhmer ? 'រក្សាទុក' : 'Save'}</span>
                        </>
                      ) : (
                        <>
                          <Edit2 size={13} />
                          <span>{isKhmer ? 'កែសម្រួល' : 'Edit'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="divide-y divide-dashed divide-slate-200">
                  {/* Full name: */}
                  <div
                    onClick={() => {
                      if (!isEditingPersonalInfo) setIsEditingPersonalInfo(true);
                    }}
                    className={`px-6 sm:px-7 py-3.5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between transition-colors ${isEditingPersonalInfo ? 'bg-blue-50/20' : 'hover:bg-slate-50/70 cursor-pointer group'
                      }`}
                  >
                    <div className="sm:w-52 shrink-0">
                      <span className="text-sm font-medium text-slate-500">Full name:</span>
                    </div>
                    <div className="flex-1 mt-1 sm:mt-0">
                      {isEditingPersonalInfo ? (
                        <input
                          type="text"
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          className="w-full max-w-md px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 font-medium"
                          placeholder="Emily Johnson"
                        />
                      ) : (
                        <div className="flex items-center justify-between text-sm font-medium text-slate-900">
                          <span>{displayName}</span>
                          <span className="text-xs text-emerald-600 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                            Click to edit
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Date of Birth: */}
                  <div
                    onClick={() => {
                      if (!isEditingPersonalInfo) setIsEditingPersonalInfo(true);
                    }}
                    className={`px-6 sm:px-7 py-3.5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between transition-colors ${isEditingPersonalInfo ? 'bg-blue-50/20' : 'hover:bg-slate-50/70 cursor-pointer group'
                      }`}
                  >
                    <div className="sm:w-52 shrink-0">
                      <span className="text-sm font-medium text-slate-500">Date of Birth:</span>
                    </div>
                    <div className="flex-1 mt-1 sm:mt-0">
                      {isEditingPersonalInfo ? (
                        <input
                          type="date"
                          value={formBirthday}
                          onChange={(e) => setFormBirthday(e.target.value)}
                          className="w-full max-w-md px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 font-medium"
                        />
                      ) : (
                        <div className="flex items-center justify-between text-sm font-medium text-slate-900">
                          <span>{displayBirthday}</span>
                          <span className="text-xs text-emerald-600 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                            Click to edit
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Gender: */}
                  <div
                    onClick={() => {
                      if (!isEditingPersonalInfo) setIsEditingPersonalInfo(true);
                    }}
                    className={`px-6 sm:px-7 py-3.5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between transition-colors ${isEditingPersonalInfo ? 'bg-blue-50/20' : 'hover:bg-slate-50/70 cursor-pointer group'
                      }`}
                  >
                    <div className="sm:w-52 shrink-0">
                      <span className="text-sm font-medium text-slate-500">Gender:</span>
                    </div>
                    <div className="flex-1 mt-1 sm:mt-0">
                      {isEditingPersonalInfo ? (
                        <select
                          value={formGender}
                          onChange={(e) => setFormGender(e.target.value)}
                          className="w-full max-w-md px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 font-medium cursor-pointer"
                        >
                          <option value="Female">Female</option>
                          <option value="Male">Male</option>
                        </select>
                      ) : (
                        <div className="flex items-center justify-between text-sm font-medium text-slate-900">
                          <span>{displayGender}</span>
                          <span className="text-xs text-emerald-600 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                            Click to edit
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Nationality: */}
                  <div
                    onClick={() => {
                      if (!isEditingPersonalInfo) setIsEditingPersonalInfo(true);
                    }}
                    className={`px-6 sm:px-7 py-3.5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between transition-colors ${isEditingPersonalInfo ? 'bg-blue-50/20' : 'hover:bg-slate-50/70 cursor-pointer group'
                      }`}
                  >
                    <div className="sm:w-52 shrink-0">
                      <span className="text-sm font-medium text-slate-500">Nationality:</span>
                    </div>
                    <div className="flex-1 mt-1 sm:mt-0">
                      {isEditingPersonalInfo ? (
                        <input
                          type="text"
                          value={formNationality}
                          onChange={(e) => setFormNationality(e.target.value)}
                          className="w-full max-w-md px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 font-medium"
                          placeholder="American"
                        />
                      ) : (
                        <div className="flex items-center justify-between text-sm font-medium text-slate-900">
                          <span>{displayNationality}</span>
                          <span className="text-xs text-emerald-600 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                            Click to edit
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Address: */}
                  <div
                    onClick={() => {
                      if (!isEditingPersonalInfo) setIsEditingPersonalInfo(true);
                    }}
                    className={`px-6 sm:px-7 py-3.5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between transition-colors ${isEditingPersonalInfo ? 'bg-blue-50/20' : 'hover:bg-slate-50/70 cursor-pointer group'
                      }`}
                  >
                    <div className="sm:w-52 shrink-0">
                      <span className="text-sm font-medium text-slate-500">Address:</span>
                    </div>
                    <div className="flex-1 mt-1 sm:mt-0">
                      {isEditingPersonalInfo ? (
                        <input
                          type="text"
                          value={formAddress}
                          onChange={(e) => setFormAddress(e.target.value)}
                          className="w-full max-w-md px-3 py-1.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 font-medium"
                          placeholder="California - United States"
                        />
                      ) : (
                        <div className="flex items-center justify-between text-sm font-medium text-slate-900">
                          <span>{formatAddressWithFlag(displayAddress)}</span>
                          <span className="text-xs text-emerald-600 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                            Click to edit
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Phone Number: */}
                  <div
                    onClick={() => {
                      if (!isEditingPersonalInfo) setIsEditingPersonalInfo(true);
                    }}
                    className={`px-6 sm:px-7 py-3.5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between transition-colors relative z-20 ${isEditingPersonalInfo ? 'bg-blue-50/20' : 'hover:bg-slate-50/70 cursor-pointer group'
                      }`}
                  >
                    <div className="sm:w-52 shrink-0">
                      <span className="text-sm font-medium text-slate-500">Phone Number:</span>
                    </div>
                    <div className="flex-1 mt-1 sm:mt-0">
                      {isEditingPersonalInfo ? (
                        <div className="max-w-md">
                          <PhoneInputField
                            value={formPhone}
                            onChange={(val) => setFormPhone(val)}
                            sizeVariant="sm"
                            theme="blue"
                          />
                        </div>
                      ) : (
                        <div className="flex items-center justify-between text-sm font-medium text-slate-900">
                          <span>{displayPhone}</span>
                          <span className="text-xs text-emerald-600 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                            Click to edit
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Email: */}
                  <div className="px-6 sm:px-7 py-3.5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between hover:bg-slate-50/70 transition-colors group">
                    <div className="sm:w-52 shrink-0">
                      <span className="text-sm font-medium text-slate-500">Email:</span>
                    </div>
                    <div className="flex-1 flex items-center justify-between text-sm font-medium text-slate-900 mt-1 sm:mt-0">
                      <div className="flex items-center gap-2">
                        <span>{displayEmail}</span>
                        {isEditingPersonalInfo && (
                          <span className="text-xs text-slate-400 font-normal italic">
                            (Primary account email)
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/60">
                        Verified
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* CARD 2: SECURITY SETTINGS (Visible in user screenshot) */}
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
                <div className="px-6 sm:px-7 pt-5 pb-3">
                  <h2 className="text-base sm:text-[17px] font-bold text-slate-900 tracking-tight">
                    Security Settings
                  </h2>
                </div>

                <div className="divide-y divide-dashed divide-slate-200">
                  {/* Password */}
                  <div
                    onClick={() => setEditingField('password')}
                    className="px-6 sm:px-7 py-3.5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between hover:bg-slate-50/70 transition-colors cursor-pointer group"
                    title="Click to change password"
                  >
                    <div className="sm:w-52 shrink-0">
                      <span className="text-sm font-medium text-slate-500">Password:</span>
                    </div>
                    <div className="flex-1 flex items-center justify-between text-sm font-medium text-slate-900 mt-1 sm:mt-0">
                      <span className="tracking-widest font-mono text-base">••••••••</span>
                      <span className="text-xs text-blue-600 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                        Change
                      </span>
                    </div>
                  </div>

                  {/* 2-Step Verification */}
                  <div className="px-6 sm:px-7 py-3.5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between hover:bg-slate-50/70 transition-colors group">
                    <div className="sm:w-52 shrink-0">
                      <span className="text-sm font-medium text-slate-500">2-Step Verification:</span>
                    </div>
                    <div className="flex-1 flex items-center justify-between text-sm font-medium text-slate-900 mt-1 sm:mt-0">
                      <span className="inline-flex items-center gap-1.5 text-emerald-600 font-semibold text-xs">
                        <CheckCircle2 size={15} /> Enabled (SMS)
                      </span>
                      <span className="text-xs text-slate-400">
                        Protected
                      </span>
                    </div>
                  </div>

                  {/* Recovery Email */}
                  <div className="px-6 sm:px-7 py-3.5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between hover:bg-slate-50/70 transition-colors group">
                    <div className="sm:w-52 shrink-0">
                      <span className="text-sm font-medium text-slate-500">Recovery Email:</span>
                    </div>
                    <div className="flex-1 flex items-center justify-between text-sm font-medium text-slate-900 mt-1 sm:mt-0">
                      <span>{displayEmail}</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* ================================================================= */}
          {/* VIEW 2: HOME OVERVIEW TAB (TASTYBYTE COLOR-THEMED ACCOUNT HUB) */}
          {/* ================================================================= */}
          {activeTab === 'home' && (
            <div className="space-y-6 sm:space-y-8 animate-fadeIn">
              {/* HERO BANNER */}
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-800 via-teal-800 to-emerald-950 text-white p-6 sm:p-8 shadow-md border border-emerald-700/40">
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-emerald-400/20 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-amber-400/20 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="space-y-3 max-w-xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-emerald-200 text-xs font-semibold">
                      <span>TastyByte Dining Club</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                      <span className={`font-bold flex items-center gap-1 ${isVip ? 'text-amber-300' : 'text-white'}`}>
                        {isVip && <Crown size={12} className="fill-amber-300 text-amber-300" />}
                        <span>
                          {isVip
                            ? (isKhmer ? 'សមាជិក VIP' : 'VIP Member')
                            : (isKhmer ? 'សមាជិកធម្មតា' : 'Normal Member')}
                        </span>
                      </span>
                    </div>

                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
                      Welcome back, {displayName}!
                    </h1>

                    <p className="text-emerald-100/90 text-xs sm:text-sm leading-relaxed">
                      Your central account hub for quick reorders, live delivery tracking, profile preferences, and member reward perks.
                    </p>

                    <div className="flex flex-wrap items-center gap-2.5 pt-2">
                      <Link
                        href="/Food"
                        className="inline-flex items-center px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-xs rounded-xl shadow-xs transition-all active:scale-95"
                      >
                        <span>Order Food Now</span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => setActiveTab('rewards-coupons')}
                        className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-gray-950 font-extrabold text-xs rounded-xl shadow-xs transition-all active:scale-95 cursor-pointer"
                      >
                        <span>Redeem Points</span>
                      </button>
                      <Link
                        href="/Orders"
                        className="inline-flex items-center px-4 py-2 bg-white/15 hover:bg-white/25 text-white font-semibold text-xs rounded-xl border border-white/20 transition-all active:scale-95"
                      >
                        <span>Live Deliveries</span>
                      </Link>
                    </div>
                  </div>

                  {/* Loyalty Points Card */}
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 shrink-0 flex flex-col justify-between w-full lg:w-72 space-y-3.5 shadow-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-emerald-200">Loyalty Rewards</span>
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300">
                        {isVip ? '👑 VIP Member' : 'Normal Member'}
                      </span>
                    </div>
                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-3xl sm:text-4xl font-black text-amber-400 tracking-tight">
                          {user?.rewardPoints || 0}
                        </span>
                        <span className="text-xs font-bold text-emerald-200 uppercase">Points</span>
                      </div>
                      <p className="text-[11px] text-emerald-100/80 mt-1">
                        {(user?.rewardPoints || 0) >= 200
                          ? 'You have enough points to claim a $5 discount voucher!'
                          : `${200 - (user?.rewardPoints || 0)} more points to unlock a $5 OFF coupon`}
                      </p>
                    </div>
                    {/* Points Progress */}
                    <div className="space-y-1">
                      <div className="w-full bg-white/20 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-amber-400 to-amber-300 h-2 rounded-full transition-all duration-700"
                          style={{
                            width: `${Math.min(100, Math.max(6, ((user?.rewardPoints || 0) / 200) * 100))}%`,
                          }}
                        />
                      </div>
                      <div className="flex justify-between text-[10px] text-emerald-200/80 font-medium">
                        <span>0 pts</span>
                        <span>Goal: 200 pts ($5 OFF)</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('rewards-coupons')}
                      className="w-full text-center text-xs font-bold text-amber-300 hover:text-white transition-colors cursor-pointer pt-1"
                    >
                      <span>Explore all {user?.coupons?.length || 0} active vouchers →</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* ACTIVE ORDER CALLOUT (If user has live orders) */}
              {activeOrders && activeOrders.length > 0 && (
                <div className="bg-emerald-50 rounded-2xl border border-emerald-300 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-2xs animate-fadeIn">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-extrabold text-emerald-950 uppercase tracking-wide">
                        Active Delivery in Progress
                      </span>
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    </div>
                    <p className="text-xs text-emerald-900 mt-0.5">
                      You have <strong>{activeOrders.length} active order{activeOrders.length > 1 ? 's' : ''}</strong> on the way to your door!
                    </p>
                  </div>
                  <Link
                    href="/Orders"
                    className="inline-flex items-center px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-xs transition-colors shrink-0"
                  >
                    <span>Track Live →</span>
                  </Link>
                </div>
              )}

              {/* 4 CORE FEATURE CARDS */}
              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <h2 className="text-base sm:text-lg font-bold text-gray-900 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                    <span>Quick Account Controls</span>
                  </h2>
                  <span className="text-xs text-gray-500 font-medium">Click any card to manage</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* CARD 1: Coupons & Rewards */}
                  <div
                    onClick={() => setActiveTab('rewards-coupons')}
                    className="group bg-white p-5 rounded-2xl border border-gray-200 hover:border-amber-400 hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col justify-between relative overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-400 to-amber-500 opacity-80 group-hover:opacity-100 transition-opacity" />
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">Rewards</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
                          {user?.rewardPoints || 0} pts
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-gray-900 group-hover:text-amber-800 transition-colors">
                        Coupons &amp; Rewards
                      </h3>
                      <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">
                        {user?.coupons?.length || 0} active coupons available. Redeem points for discount vouchers.
                      </p>
                    </div>
                    <div className="pt-4 text-xs font-bold text-amber-700 group-hover:text-amber-800">
                      <span>Redeem rewards →</span>
                    </div>
                  </div>

                  {/* CARD 2: Payments & Orders */}
                  <div
                    onClick={() => setActiveTab('payments')}
                    className="group bg-white p-5 rounded-2xl border border-gray-200 hover:border-emerald-500 hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col justify-between relative overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 opacity-80 group-hover:opacity-100 transition-opacity" />
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">Orders</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-200">
                          {orders.length} orders
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-gray-900 group-hover:text-emerald-800 transition-colors">
                        Payments &amp; Orders
                      </h3>
                      <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">
                        Total spent: <strong>${totalOrderPayment.toFixed(2)}</strong>. Review invoices and reorders.
                      </p>
                    </div>
                    <div className="pt-4 text-xs font-bold text-emerald-700 group-hover:text-emerald-800">
                      <span>View history →</span>
                    </div>
                  </div>

                  {/* CARD 3: Personal Profile */}
                  <div
                    onClick={() => setActiveTab('personal-info')}
                    className="group bg-white p-5 rounded-2xl border border-gray-200 hover:border-teal-500 hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col justify-between relative overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-500 to-cyan-500 opacity-80 group-hover:opacity-100 transition-opacity" />
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold text-teal-800 uppercase tracking-wider">Profile</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-50 text-teal-900 border border-teal-200">
                          Verified
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-gray-900 group-hover:text-teal-800 transition-colors">
                        Personal Info
                      </h3>
                      <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">
                        Update your name, avatar, contact phone, and primary delivery drop-off.
                      </p>
                    </div>
                    <div className="pt-4 text-xs font-bold text-teal-700 group-hover:text-teal-800">
                      <span>Manage profile →</span>
                    </div>
                  </div>

                  {/* CARD 4: Security */}
                  <div
                    onClick={() => setActiveTab('security')}
                    className="group bg-white p-5 rounded-2xl border border-gray-200 hover:border-indigo-500 hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col justify-between relative overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 opacity-80 group-hover:opacity-100 transition-opacity" />
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold text-indigo-800 uppercase tracking-wider">Security</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-900 border border-indigo-200">
                          Protected
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-gray-900 group-hover:text-indigo-800 transition-colors">
                        Security Center
                      </h3>
                      <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">
                        Control passwords, phone verification, and secure device access.
                      </p>
                    </div>
                    <div className="pt-4 text-xs font-bold text-indigo-700 group-hover:text-indigo-800">
                      <span>Review security →</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* QUICK FOOD EXPLORER BAR */}
              <div className="bg-white rounded-2xl border border-[#dadce0] p-5 sm:p-6 shadow-2xs space-y-3.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">
                      {isKhmer ? 'ឃ្លានមែនទេ? រុករកប្រភេទពេញនិយម' : 'Hungry? Explore Popular Categories'}
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {isKhmer ? 'ដឹកជញ្ជូនរហ័ស ៣០ នាទី ពីផ្ទះបាយកំពូលៗនៅភ្នំពេញ' : 'Fast 30-min delivery from top Phnom Penh kitchens'}
                    </p>
                  </div>
                  <Link
                    href="/Food"
                    className="text-xs font-bold text-emerald-700 hover:text-emerald-800 self-start sm:self-auto"
                  >
                    <span>{isKhmer ? 'មើលមុខម្ហូបទាំងអស់ →' : 'View all foods →'}</span>
                  </Link>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 pt-1">
                  {[
                    { label: isKhmer ? 'ប៊ឺហ្គឺ' : 'Burgers', query: 'burger' },
                    { label: isKhmer ? 'ភីហ្សា' : 'Artisan Pizza', query: 'pizza' },
                    { label: isKhmer ? 'ម្ហូបអាស៊ី' : 'Asian Bowls', query: 'khmer' },
                    { label: isKhmer ? 'សាឡាត់សុខភាព' : 'Healthy Salads', query: 'salad' },
                    { label: isKhmer ? 'តែគុជ & កាហ្វេ' : 'Boba & Coffee', query: 'coffee' },
                    { label: isKhmer ? 'បង្អែមផ្អែមៗ' : 'Sweet Treats', query: 'dessert' },
                  ].map((cat) => (
                    <Link
                      key={cat.label}
                      href={`/Food?search=${cat.query}`}
                      className="p-3 rounded-xl border border-gray-200 text-center transition-all hover:border-emerald-500 hover:bg-emerald-50/40 text-xs font-bold text-gray-800"
                    >
                      {cat.label}
                    </Link>
                  ))}
                </div>
              </div>

              {/* TASTYBYTE DINING GUARANTEE STRIP */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200/70">
                  <h4 className="text-xs font-bold text-emerald-950">
                    {isKhmer ? 'ដឹកជញ្ជូនរហ័សទាន់ចិត្ត' : 'Ultra-Fast Delivery'}
                  </h4>
                  <p className="text-[11px] text-emerald-800/80 mt-0.5">
                    {isKhmer ? 'ក្រោម ៤៥ នាទី ក្តៅៗដល់មាត់ទ្វារ' : 'Under 45 mins hot to door'}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200/70">
                  <h4 className="text-xs font-bold text-amber-950">
                    {isKhmer ? 'ទទួលបានពិន្ទុរាល់ពេលកុម្ម៉ង់' : 'Earn Points Every Order'}
                  </h4>
                  <p className="text-[11px] text-amber-800/80 mt-0.5">
                    {isKhmer ? '១០ ពិន្ទុរង្វាន់រាល់ចំណាយ ១ ដុល្លារ' : '10 loyalty points per $1 spent'}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-teal-50/60 border border-teal-200/70">
                  <h4 className="text-xs font-bold text-teal-950">
                    {isKhmer ? 'ធានាគុណភាព' : 'Quality Guarantee'}
                  </h4>
                  <p className="text-[11px] text-teal-800/80 mt-0.5">
                    {isKhmer ? 'ធានាចម្អិនថ្មីៗ និងស្រស់ ១០០%' : '100% fresh prep guarantee'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* VIEW 3: PAYMENTS & SUBSCRIPTIONS TAB */}
          {/* ================================================================= */}
          {activeTab === 'payments' && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h1 className="text-2xl sm:text-3xl font-normal text-[#202124]">
                  {isKhmer ? 'ការទូទាត់ & វិក្កយបត្រ' : 'Payments & subscriptions'}
                </h1>
                <p className="text-sm text-[#5f6368] mt-1">
                  {isKhmer ? 'វិធីសាស្ត្រទូទាត់ វិក្កយបត្រកុម្ម៉ង់ និងប្រវត្តិប្រតិបត្តិការអាហាររបស់អ្នក' : 'Your payment methods, order bills, and food transaction history'}
                </p>
              </div>

              {/* Order payment stats card */}
              <div className="bg-white p-6 rounded-2xl border border-[#dadce0]">
                <div className="flex items-center justify-between pb-4 border-b border-[#dadce0]/70">
                  <div>
                    <h3 className="text-base font-semibold text-[#202124]">
                      {isKhmer ? 'សង្ខេបការទូទាត់ការកុម្ម៉ង់' : 'Order Payment Summary'}
                    </h3>
                    <p className="text-xs text-[#5f6368]">
                      {isKhmer ? 'គណនី' : 'Account'}: {displayEmail}
                    </p>
                  </div>
                  <span className="text-xl font-bold font-mono text-emerald-700">
                    ${totalOrderPayment.toFixed(2)}
                  </span>
                </div>

                <div className="py-4 grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <div className="p-3 bg-gray-50 rounded-xl">
                    <span className="text-[10px] text-gray-500 uppercase font-bold block">
                      {isKhmer ? 'ចំនួនការកុម្ម៉ង់' : 'Orders Count'}
                    </span>
                    <span className="text-lg font-bold text-gray-900 font-mono">
                      {orders.length}
                    </span>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-xl">
                    <span className="text-[10px] text-gray-500 uppercase font-bold block">
                      {isKhmer ? 'ការកុម្ម៉ង់កំពុងដំណើរការ' : 'Active Orders'}
                    </span>
                    <span className="text-lg font-bold text-emerald-700 font-mono">
                      {activeOrders.length}
                    </span>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-xl col-span-2 sm:col-span-1">
                    <span className="text-[10px] text-gray-500 uppercase font-bold block">
                      {isKhmer ? 'ពិន្ទុរង្វាន់' : 'Reward Points'}
                    </span>
                    <span className="text-lg font-bold text-amber-600 font-mono">
                      {user?.rewardPoints || 0} {isKhmer ? 'ពិន្ទុ' : 'pts'}
                    </span>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const nextState = !showOrderBills;
                      setShowOrderBills(nextState);
                      if (nextState) {
                        setTimeout(() => {
                          const el = document.getElementById('order-bills-section');
                          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }, 60);
                      }
                    }}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer shadow-2xs ${
                      showOrderBills
                        ? 'bg-emerald-700 text-white ring-2 ring-emerald-500/30'
                        : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    }`}
                  >
                    <ReceiptText size={15} />
                    <span>{showOrderBills ? 'Hide Order Bills' : 'View All Order Bills'}</span>
                    <span className="px-1.5 py-0.5 rounded-full bg-white/20 text-[10px] font-mono">
                      {orders.length}
                    </span>
                  </button>
                  <Link
                    href="/Food"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                  >
                    <span>Browse Food Menu</span>
                  </Link>
                </div>
              </div>

              {/* ORDER BILLS LIST SECTION (3 LISTS: All, Discount, Non-Discount) */}
              {showOrderBills && (
                <div id="order-bills-section" className="bg-white rounded-2xl border border-[#dadce0] p-5 sm:p-6 shadow-2xs space-y-5 animate-fadeIn scroll-mt-24">
                  {/* Header + 3 Filter Tabs */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#dadce0]/70">
                    <div>
                      <h2 className="text-base sm:text-lg font-bold text-gray-900 tracking-tight flex items-center gap-2">
                        <ReceiptText size={18} className="text-emerald-600 shrink-0" />
                        <span>Order Bills &amp; Invoices</span>
                      </h2>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Filter and review your order transactions by discount status
                      </p>
                    </div>

                    {/* 3 LIST TABS: All, Discount, Non-Discount */}
                    <div className="flex items-center p-1 bg-slate-100 rounded-xl gap-1 shrink-0 self-start sm:self-auto">
                      {/* 1. All */}
                      <button
                        type="button"
                        onClick={() => setOrderBillFilter('all')}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          orderBillFilter === 'all'
                            ? 'bg-white text-emerald-800 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                        }`}
                      >
                        <span>All</span>
                        <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                          orderBillFilter === 'all' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'
                        }`}>
                          {orders.length}
                        </span>
                      </button>

                      {/* 2. Discount */}
                      <button
                        type="button"
                        onClick={() => setOrderBillFilter('discount')}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          orderBillFilter === 'discount'
                            ? 'bg-white text-emerald-800 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                        }`}
                      >
                        <Tag size={12} className={orderBillFilter === 'discount' ? 'text-emerald-600' : 'text-slate-400'} />
                        <span>Discount</span>
                        <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                          orderBillFilter === 'discount' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'
                        }`}>
                          {discountOrders.length}
                        </span>
                      </button>

                      {/* 3. Non-Discount */}
                      <button
                        type="button"
                        onClick={() => setOrderBillFilter('non-discount')}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          orderBillFilter === 'non-discount'
                            ? 'bg-white text-emerald-800 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                        }`}
                      >
                        <span>Non-Discount</span>
                        <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                          orderBillFilter === 'non-discount' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'
                        }`}>
                          {nonDiscountOrders.length}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Orders Content */}
                  {displayedOrders.length === 0 ? (
                    <div className="py-12 px-4 text-center">
                      <div className="w-12 h-12 mx-auto mb-3 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center">
                        <ReceiptText size={22} />
                      </div>
                      <p className="text-sm font-bold text-gray-800">
                        {orderBillFilter === 'discount'
                          ? 'No discount orders found'
                          : orderBillFilter === 'non-discount'
                          ? 'No non-discount orders found'
                          : 'No order bills recorded yet'}
                      </p>
                      <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
                        {orderBillFilter === 'discount'
                          ? 'Orders with promotional codes or redeemed loyalty point discounts will appear in this list.'
                          : orderBillFilter === 'non-discount'
                          ? 'Orders placed without discount vouchers will appear in this list.'
                          : 'You have not placed any orders yet. Explore our delicious menu to get started!'}
                      </p>
                      <div className="mt-4">
                        <Link
                          href="/Food"
                          className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-colors shadow-2xs"
                        >
                          <ShoppingBag size={13} />
                          <span>Order Food Now</span>
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {displayedOrders.map((order) => {
                        const discountAmt = order.bill?.discountAmount || 0;
                        const discountPct = order.bill?.discountPercent || 0;
                        const promoCode = order.bill?.promoApplied;
                        const hasDiscount = discountAmt > 0 || discountPct > 0 || Boolean(promoCode);

                        return (
                          <div
                            key={order.id}
                            className="p-4 sm:p-5 rounded-2xl border border-slate-200 hover:border-emerald-500/40 hover:shadow-xs transition-all bg-white"
                          >
                            {/* Card Top: Order Number, Date, Status & Discount Tag */}
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3.5 border-b border-slate-100">
                              <div className="flex items-center gap-2.5">
                                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold shrink-0">
                                  <ReceiptText size={18} />
                                </div>
                                <div>
                                  <div className="flex items-center gap-2">
                                    <span className="text-xs font-extrabold text-gray-900 font-mono">
                                      #{order.orderNumber}
                                    </span>
                                    {/* Discount badge */}
                                    {hasDiscount ? (
                                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                                        <Tag size={10} />
                                        <span>
                                          Discounted {discountPct > 0 ? `(${discountPct}% OFF)` : `(-$${discountAmt.toFixed(2)})`}
                                        </span>
                                      </span>
                                    ) : (
                                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 text-slate-600 border border-slate-200">
                                        Non-Discount
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-[11px] text-gray-500 flex items-center gap-1.5 mt-0.5">
                                    <Calendar size={11} className="text-gray-400" />
                                    <span>
                                      {new Date(order.createdAt).toLocaleDateString('en-US', {
                                        month: 'short',
                                        day: 'numeric',
                                        year: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit',
                                      })}
                                    </span>
                                  </p>
                                </div>
                              </div>

                              {/* Status Badge */}
                              <div className="self-start sm:self-auto">
                                <span
                                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                                    order.status === 'Delivered'
                                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                      : order.status === 'Cancelled'
                                      ? 'bg-rose-50 text-rose-700 border border-rose-200'
                                      : 'bg-amber-50 text-amber-800 border border-amber-200'
                                  }`}
                                >
                                  {order.status === 'Delivered' && <CheckCircle2 size={12} className="text-emerald-600" />}
                                  <span>{order.status}</span>
                                </span>
                              </div>
                            </div>

                            {/* Items List */}
                            <div className="py-3 space-y-1.5">
                              {order.items.map((item, idx) => (
                                <div key={idx} className="flex items-center justify-between text-xs text-gray-700">
                                  <div className="flex items-center gap-2 min-w-0">
                                    <span className="w-5 h-5 rounded-md bg-slate-100 text-slate-700 font-bold flex items-center justify-center text-[10px] shrink-0 font-mono">
                                      {item.quantity}×
                                    </span>
                                    <span className="font-medium text-gray-900 truncate">
                                      {item.name}
                                    </span>
                                  </div>
                                  <span className="font-mono text-gray-700 font-semibold shrink-0 ml-2">
                                    ${(item.price * item.quantity).toFixed(2)}
                                  </span>
                                </div>
                              ))}
                            </div>

                            {/* Bill Calculation Breakdown */}
                            <div className="pt-3 border-t border-dashed border-slate-200 bg-slate-50/70 -mx-4 sm:-mx-5 px-4 sm:px-5 py-3 rounded-b-xl mt-2 space-y-1 text-xs">
                              <div className="flex items-center justify-between text-gray-500">
                                <span>Subtotal:</span>
                                <span className="font-mono text-gray-700">${order.bill?.subtotal?.toFixed(2)}</span>
                              </div>

                              {hasDiscount && (
                                <div className="flex items-center justify-between text-emerald-700 font-semibold">
                                  <span className="flex items-center gap-1">
                                    <Tag size={11} />
                                    <span>Discount {promoCode ? `(${promoCode})` : ''}:</span>
                                  </span>
                                  <span className="font-mono">-${discountAmt.toFixed(2)}</span>
                                </div>
                              )}

                              <div className="flex items-center justify-between text-gray-500">
                                <span>Delivery Fee:</span>
                                <span className="font-mono text-gray-700">
                                  {(order.bill?.deliveryFee || 0) === 0 ? 'FREE' : `$${order.bill?.deliveryFee?.toFixed(2)}`}
                                </span>
                              </div>

                              <div className="flex items-center justify-between text-gray-900 font-bold pt-1.5 border-t border-slate-200 text-sm">
                                <div className="flex items-center gap-2">
                                  <span>Total Paid:</span>
                                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-200 text-slate-700 font-normal">
                                    {order.bill?.paymentMethod || 'Paid'}
                                  </span>
                                </div>
                                <span className="font-mono text-emerald-700 text-base font-extrabold">
                                  ${order.bill?.total?.toFixed(2)}
                                </span>
                              </div>

                              <div className="pt-2 flex items-center justify-between">
                                <span className="text-[10px] text-gray-400 font-mono">
                                  TX: {order.bill?.transactionId || `TX-${order.id.slice(0, 8)}`}
                                </span>
                                <Link
                                  href={`/Orders?orderId=${order.id}&tab=detail`}
                                  className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-800 hover:underline cursor-pointer"
                                >
                                  <span>View Receipt &amp; Live Tracking</span>
                                  <ArrowUpRight size={13} />
                                </Link>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* ================================================================= */}
          {/* VIEW 4: COUPONS & REWARDS TAB */}
          {/* ================================================================= */}
          {/* ================================================================= */}
          {/* VIEW 4: COUPONS & REWARDS TAB */}
          {/* ================================================================= */}
          {activeTab === 'rewards-coupons' && (() => {
            const userPoints = user?.rewardPoints || 0;
            const sortedTiers = [...REWARD_COUPON_TIERS].sort((a, b) => a.pointsCost - b.pointsCost);
            const nextMilestoneTier = sortedTiers.find((t) => t.pointsCost > userPoints) || sortedTiers[sortedTiers.length - 1];
            const pointsToNext = Math.max(0, nextMilestoneTier.pointsCost - userPoints);
            const milestoneProgress = Math.min(100, Math.round((userPoints / nextMilestoneTier.pointsCost) * 100));
            const canAffordAny = userPoints >= sortedTiers[0].pointsCost;

            const allCoupons = user?.coupons || [];
            // Ensure WELCOME10 is included once if valid, without duplicating
            const hasWelcomeInList = allCoupons.some((c) => c.code === 'WELCOME10');
            const effectiveCoupons = [...allCoupons];
            if (!hasWelcomeInList && couponStatus.isValid && !couponStatus.isUsed && !couponStatus.isExpired) {
              const now = new Date();
              const expiry = new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000);
              effectiveCoupons.push({
                id: 'coupon-welcome-10',
                code: 'WELCOME10',
                title: 'New User 10% OFF',
                discountPercent: 10,
                createdAt: now.toISOString(),
                expiresAt: expiry.toISOString(),
                isUsed: false,
              });
            }
            const activeCoupons = effectiveCoupons.filter((c) => !c.isUsed);
            const totalAvailableCount = activeCoupons.length;


            return (
              <div className="space-y-4 sm:space-y-6 lg:space-y-8 animate-fadeIn">
                {/* Header */}
                <div>
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight">
                    {isKhmer ? 'ប័ណ្ណបញ្ចុះតម្លៃ & រង្វាន់' : 'Coupons & rewards'}
                  </h1>
                  <p className="text-xs sm:text-sm lg:text-base text-gray-500 mt-1 sm:mt-1.5 leading-relaxed">
                    {isKhmer
                      ? 'សន្ំពិន្ទុរង្វាន់រាល់ពេលកុម្ម៉ង់អាហារ ហើយប្តូរយកប័ណ្ណបញ្ចុះតម្លៃ'
                      : 'Accumulate loyalty points on every food order and exchange them for discount coupons'}
                  </p>
                </div>

                {/* Redemption & Action Toast Alert */}
                {redeemToast && (
                  <div className="p-3 sm:p-4 bg-emerald-50 border border-emerald-200 rounded-xl sm:rounded-2xl flex items-center justify-between gap-3 text-xs sm:text-sm text-emerald-900 font-medium shadow-xs animate-fadeIn">
                    <div className="flex items-center gap-2.5">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                        <CheckCircle2 size={14} className="sm:w-[15px] sm:h-[15px]" />
                      </div>
                      <span>{redeemToast}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setRedeemToast(null)}
                      className="p-1 hover:bg-emerald-100 rounded-lg text-emerald-700 transition-colors cursor-pointer"
                    >
                      <X size={15} />
                    </button>
                  </div>
                )}

                {/* MY ACTIVE VOUCHERS (SHOWN AT TOP FOR IMMEDIATE COPY & APPLY) */}
                {totalAvailableCount > 0 && (
                  <div id="active-vouchers" className="bg-white rounded-2xl sm:rounded-3xl border border-gray-200 p-4 sm:p-6 lg:p-8 shadow-2xs space-y-4 sm:space-y-5 scroll-mt-20">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 pb-3 sm:pb-4 border-b border-gray-100">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900">My Active Vouchers</h3>
                          <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                            Ready to use
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-gray-500 mt-0.5">Tap &ldquo;Copy&rdquo; or &ldquo;Apply &amp; Order&rdquo; to use your discount immediately at checkout.</p>
                      </div>
                      <span className="self-start sm:self-auto text-xs sm:text-sm font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full shrink-0">
                        {totalAvailableCount} active
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
                      {activeCoupons.map((coupon, idx) => (
                        <div key={coupon.id || idx} className="rounded-xl sm:rounded-2xl border border-emerald-200 bg-emerald-50/30 p-3 sm:p-4 lg:p-5 flex flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <span className="text-sm sm:text-base font-bold text-gray-900 truncate block">{coupon.title || `${coupon.discountPercent || 10}% OFF Voucher`}</span>
                              <p className="text-xs sm:text-sm text-gray-500 mt-1">Instant discount deducted from entire food subtotal.</p>
                            </div>
                            <span className="text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 shrink-0">
                              Active
                            </span>
                          </div>
                          <div className="mt-3.5 sm:mt-4 pt-3 border-t border-emerald-200/60 flex flex-col xs:flex-row items-stretch xs:items-center justify-between gap-2.5">
                            <span className="font-mono text-xs sm:text-sm font-bold text-emerald-900 tracking-wider">{coupon.code}</span>
                            <div className="flex items-center gap-2 w-full xs:w-auto justify-end">
                              <button
                                type="button"
                                onClick={() => handleCopyCode(coupon.code)}
                                className="flex-1 xs:flex-initial text-center px-2.5 sm:px-3 py-1.5 rounded-xl border border-gray-200 bg-white text-gray-700 text-xs font-semibold hover:bg-gray-50 cursor-pointer shadow-2xs active:scale-95"
                              >
                                {copiedCode === coupon.code ? 'Copied' : 'Copy'}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleApplyAndOrder(coupon.code)}
                                className="flex-1 xs:flex-initial text-center px-3 sm:px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer whitespace-nowrap shadow-xs active:scale-95"
                              >
                                Apply &amp; Order
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* HERO POINTS BANNER */}
                <div className="bg-gradient-to-b from-[#06382c] via-[#073d31] to-[#0a2721] text-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 md:p-8 lg:p-10 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-6 lg:gap-8">
                  <div className="space-y-2.5 sm:space-y-3.5">
                    <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 sm:py-1 bg-[#134e42]/80 border border-[#1b6152] rounded-full text-[11px] sm:text-xs font-semibold text-white">
                      {isVip ? (
                        <>
                          <Crown size={12} className="fill-amber-400 text-amber-400" />
                          <span className="text-amber-300 font-bold">
                            {isKhmer ? 'សមាជិក VIP (ពិន្ទុគុណនឹង 2)' : 'VIP Member • 2x Points Boost Active'}
                          </span>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={openVipModal}
                          className="inline-flex items-center gap-1.5 cursor-pointer hover:text-amber-300 transition-colors"
                        >
                          <span>
                            {isKhmer
                              ? 'សមាជិកធម្មតា • ដំឡើងទៅ VIP ដើម្បីទទួលពិន្ទុ 2x'
                              : 'Normal Member • Upgrade to VIP ($9.99)'}
                          </span>
                        </button>
                      )}
                    </div>

                    <div>
                      <span className="text-[10px] sm:text-xs font-bold text-emerald-400 uppercase tracking-wider block">
                        AVAILABLE POINTS BALANCE
                      </span>
                      <div className="flex items-baseline gap-1.5 sm:gap-2 mt-1">
                        <span className="text-4xl sm:text-5xl lg:text-6xl font-black text-amber-400 font-mono tracking-tight leading-none">
                          {userPoints}
                        </span>
                        <span className="text-lg sm:text-xl lg:text-2xl font-bold text-emerald-200">
                          PTS
                        </span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-emerald-100/80 max-w-md lg:max-w-xl leading-relaxed">
                      Earn 2 loyalty points for every $10 spent ($5 = 1 pt). Points never expire on active accounts.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 sm:gap-3 w-full sm:w-auto md:w-56 lg:w-64 shrink-0">
                    <Link
                      href="/Food"
                      className="w-full py-2.5 sm:py-3 px-4 bg-amber-400 hover:bg-amber-500 text-gray-950 font-bold text-xs sm:text-sm rounded-xl shadow-xs transition-colors text-center"
                    >
                      Order Food &amp; Earn PTS
                    </Link>
                    <Link
                      href="/Orders?tab=history"
                      className="w-full py-2.5 sm:py-3 px-4 bg-[#133e36] hover:bg-[#1b4d44] text-white border border-[#24574c] font-semibold text-xs sm:text-sm rounded-xl transition-colors text-center"
                    >
                      View Orders
                    </Link>
                  </div>
                </div>

                {/* REDEEM DISCOUNT COUPONS */}
                <div className="bg-white rounded-2xl sm:rounded-3xl border border-gray-200 p-4 sm:p-6 lg:p-8 shadow-2xs space-y-4 sm:space-y-6">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 pb-3 sm:pb-4 border-b border-gray-100">
                    <div>
                      <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900">
                        {isKhmer ? 'ប្ដូរយករង្វាន់ប័ណ្ណបញ្ចុះតម្លៃ' : 'Redeem Discount Coupons'}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                        {isKhmer
                          ? 'ប្ដូរពិន្ទុដែលអ្នកបានសន្សំដើម្បីទទួលបានប័ណ្ណបញ្ចុះតម្លៃភ្លាមៗ'
                          : 'Exchange your accumulated points for instant checkout coupon vouchers'}
                      </p>
                    </div>

                    <div className="self-start sm:self-auto shrink-0">
                      <span className="px-2.5 sm:px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs sm:text-sm font-semibold">
                        {isKhmer ? `សមតុល្យ៖ ${userPoints} ពិន្ទុ` : `Balance: ${userPoints} pts`}
                      </span>
                    </div>
                  </div>

                  {/* Responsive Grid of Tier Cards: 3 on row 1, 2 on row 2 centered */}
                  <div className="flex flex-wrap justify-center gap-4 sm:gap-5">
                    {REWARD_COUPON_TIERS.map((tier) => {
                      const canAfford = userPoints >= tier.pointsCost;
                      const diff = tier.pointsCost - userPoints;
                      const khInfo = TIER_TRANSLATIONS_KH[tier.id];
                      const titleText = isKhmer && khInfo ? khInfo.title : tier.title;
                      const descriptionText = isKhmer && khInfo ? khInfo.description : tier.description;
                      const badgeText = isKhmer && khInfo ? khInfo.badge : tier.badge;

                      return (
                        <div
                          key={tier.id}
                          className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.85rem)] rounded-2xl border border-gray-200/90 bg-white p-4 sm:p-5 flex flex-col justify-between hover:border-emerald-300 hover:shadow-md transition-all duration-200 shadow-2xs group"
                        >
                          <div>
                            {/* Top row: Discount Tag (left) & Deal Badge (right) */}
                            <div className="flex items-center justify-between gap-2 pb-2">
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 font-extrabold text-xs sm:text-sm border border-emerald-200/80 shadow-2xs whitespace-nowrap">
                                <Percent size={13} className="text-emerald-600" />
                                <span>{tier.discountPercent}% OFF</span>
                              </span>

                              <span className="inline-flex items-center text-[10px] sm:text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200/80 shadow-2xs whitespace-nowrap">
                                {badgeText}
                              </span>
                            </div>

                            {/* Title: 100% full width, bold, clear */}
                            <div className="mt-1">
                              <h4 className="text-sm sm:text-base font-bold text-gray-900 tracking-tight leading-snug">
                                {titleText}
                              </h4>
                              {/* Coupon Code Pill */}
                              <div className="mt-1.5 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-slate-50 border border-dashed border-slate-300 text-[11px] font-mono font-semibold text-slate-600">
                                <Ticket size={12} className="text-slate-400" />
                                <span className="text-slate-400">{isKhmer ? 'កូដ៖' : 'Code:'}</span>
                                <span className="text-slate-900 font-bold tracking-wider">{tier.code}</span>
                              </div>
                            </div>

                            {/* Description */}
                            <p className="text-xs text-gray-500 mt-2.5 leading-relaxed min-h-[36px]">
                              {descriptionText}
                            </p>
                          </div>

                          {/* Bottom section: Points + Action Button */}
                          <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
                            <div className="flex items-baseline gap-1 shrink-0">
                              <span className="text-base sm:text-lg lg:text-xl font-black text-emerald-800 font-mono">
                                {tier.pointsCost}
                              </span>
                              <span className="text-[11px] sm:text-xs text-gray-400 font-semibold">
                                {isKhmer ? 'ពិន្ទុ' : 'PTS'}
                              </span>
                            </div>

                            {canAfford ? (
                              <button
                                type="button"
                                onClick={() => handleRedeemTier(tier)}
                                className="px-3.5 sm:px-4 py-1.5 sm:py-2 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white text-xs sm:text-sm font-bold rounded-xl shadow-xs transition-all shrink-0 cursor-pointer"
                              >
                                {isKhmer ? 'ប្ដូរយក' : 'Redeem'}
                              </button>
                            ) : (
                              <span className="px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl bg-gray-100 text-gray-400 text-[11px] sm:text-xs font-medium shrink-0 cursor-not-allowed border border-gray-200/50 whitespace-nowrap">
                                {isKhmer ? `ខ្វះ ${diff} ពិន្ទុ` : `Need ${diff} pts`}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 5. POINTS ACTIVITY HISTORY */}
                <div className="bg-white rounded-2xl sm:rounded-3xl border border-[#dadce0] p-4 sm:p-6 lg:p-8 shadow-2xs space-y-3 sm:space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 pb-3 sm:pb-4 border-b border-[#dadce0]/70">
                    <div>
                      <h3 className="text-base sm:text-lg lg:text-xl font-bold text-[#202124]">
                        {isKhmer ? 'ប្រវត្តិនៃការប្រើប្រាស់ពិន្ទុ' : 'Points Activity History'}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#5f6368] mt-0.5">
                        {isKhmer
                          ? 'តាមដានរាល់ពិន្ទុដែលទទួលបានពីការកុម្ម៉ង់ និងចំណាយលើប័ណ្ណបញ្ចុះតម្លៃ'
                          : 'Track every point earned from orders and spent on discount vouchers'}
                      </p>
                    </div>
                    <span className="self-start sm:self-auto text-xs sm:text-sm font-semibold text-gray-500">
                      {user?.pointHistory?.length || 0} {isKhmer ? 'ប្រតិបត្តិការ' : 'Transactions'}
                    </span>
                  </div>

                  {user?.pointHistory && user.pointHistory.length > 0 ? (
                    <div className="divide-y divide-gray-100 mt-2">
                      {user.pointHistory.map((item) => (
                        <div key={item.id} className="py-2.5 sm:py-3.5 flex items-center justify-between gap-2.5 sm:gap-3 text-xs sm:text-sm hover:bg-gray-50/50 px-2 sm:px-3 rounded-xl transition-colors">
                          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                            <div
                              className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-black text-xs shrink-0 ${
                                item.type === 'earned'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-rose-100 text-rose-800'
                              }`}
                            >
                              {item.type === 'earned' ? '+' : '-'}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="font-bold text-gray-900 truncate text-xs sm:text-sm">{item.title}</p>
                              <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5">{item.date}</p>
                            </div>
                          </div>

                          <span
                            className={`font-mono font-extrabold text-[11px] sm:text-xs px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg shrink-0 whitespace-nowrap ${
                              item.type === 'earned'
                                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                : 'bg-rose-50 text-rose-700 border border-rose-200'
                            }`}
                          >
                            {item.type === 'earned' ? `+${item.points}` : `-${item.points}`} {isKhmer ? 'ពិន្ទុ' : 'PTS'}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-8 text-center text-xs sm:text-sm text-gray-400">
                      {isKhmer
                        ? 'មិនទាន់មានប្រវត្តិពិន្ទុនៅឡើយទេ។ ការកុម្ម៉ង់របស់អ្នកនឹងទទួលបានពិន្ទុដោយស្វ័យប្រវត្តិ!'
                        : 'No points activity recorded yet. Orders you place will automatically earn points and appear here!'}
                    </div>
                  )}
                </div>
              </div>
            );
          })()}

          {/* ================================================================= */}
          {/* VIEW 5: SECURITY TAB */}
          {/* ================================================================= */}
          {activeTab === 'security' && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h1 className="text-2xl sm:text-3xl font-normal text-[#202124]">Security</h1>
                <p className="text-sm text-[#5f6368] mt-1">
                  Settings and recommendations to help keep your TastyByte account secure
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#dadce0] space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-[#202124]">Password</h3>
                    <p className="text-xs text-[#5f6368]">
                      Last changed recently • Strong password recommended
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingField('password')}
                    className="text-xs font-semibold text-[#1a73e8] hover:underline cursor-pointer"
                  >
                    Change password
                  </button>
                </div>

                <div className="pt-3 border-t border-[#dadce0]/70 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-[#202124]">
                      2-Step Verification
                    </h3>
                    <p className="text-xs text-[#5f6368]">
                      Protect your account with extra security
                    </p>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    Active
                  </span>
                </div>
              </div>
            </div>
          )}



          {/* ================================================================= */}
          {/* OTHER TABS: PEOPLE & SHARING, ABOUT */}
          {/* ================================================================= */}
          {(activeTab === 'people-sharing' || activeTab === 'about') && (
            <div className="space-y-6 animate-fadeIn">
              <div>
                <h1 className="text-2xl sm:text-3xl font-normal text-[#202124] capitalize">
                  {activeTab.replace('-', ' & ')}
                </h1>
                <p className="text-sm text-[#5f6368] mt-1">
                  Configure sharing settings and app information in TastyByte.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-[#dadce0]">
                <p className="text-xs text-gray-600 leading-relaxed">
                  Your TastyByte account data is protected and kept private. We only share details with kitchen partners and delivery drivers necessary to prepare and transport your food orders.
                </p>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => setActiveTab('personal-info')}
                    className="text-xs font-semibold text-[#1a73e8] hover:underline cursor-pointer"
                  >
                    ← Back to Personal info
                  </button>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* ========================================================================= */}
      {/* GOOGLE-STYLE MODAL FOR EDITING FIELDS (NAME, BIRTHDAY, GENDER, PHONE, ETC) */}
      {/* ========================================================================= */}
      {editingField && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-2xs p-4 animate-fadeIn">
          <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-[#dadce0] overflow-hidden animate-modalPop">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-[#dadce0] flex items-center justify-between">
              <h3 className="text-base font-semibold text-[#202124]">
                {editingField === 'name' && 'Change Name'}
                {editingField === 'birthday' && 'Edit Birthday'}
                {editingField === 'gender' && 'Gender'}
                {editingField === 'nationality' && 'Edit Nationality'}
                {editingField === 'phone' && 'Change Phone Number'}
                {editingField === 'address' && 'Change Delivery Address'}
                {editingField === 'password' && 'Change Password'}
                {editingField === 'photo' && 'Profile Picture'}
              </h3>
              <button
                type="button"
                onClick={() => setEditingField(null)}
                className="p-1.5 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              {/* Name Editor */}
              {editingField === 'name' && (
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Your Full Name
                  </label>
                  <input
                    type="text"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-[#1a73e8] focus:ring-2 focus:ring-[#1a73e8]/20 text-gray-900"
                    placeholder="Emily Johnson"
                    autoFocus
                  />
                  <p className="text-[11px] text-gray-500 mt-1.5">
                    Changes will be reflected across your orders and receipts.
                  </p>
                </div>
              )}

              {/* Birthday Editor */}
              {editingField === 'birthday' && (
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    value={formBirthday}
                    onChange={(e) => setFormBirthday(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-[#1a73e8] focus:ring-2 focus:ring-[#1a73e8]/20 text-gray-900"
                  />
                  <p className="text-[11px] text-gray-500 mt-1.5">
                    Your birthday helps unlock special birthday dessert rewards!
                  </p>
                </div>
              )}

              {/* Gender Editor */}
              {editingField === 'gender' && (
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">
                    Select Gender
                  </label>
                  <div className="space-y-2">
                    {['Female', 'Male', 'Rather not say', 'Custom'].map((g) => (
                      <label
                        key={g}
                        className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${formGender === g
                            ? 'bg-blue-50/70 border-[#1a73e8] text-[#1967d2]'
                            : 'border-gray-200 hover:bg-gray-50 text-gray-800'
                          }`}
                      >
                        <span className="text-xs font-semibold">{g}</span>
                        <input
                          type="radio"
                          name="gender-radio"
                          value={g}
                          checked={formGender === g}
                          onChange={() => setFormGender(g)}
                          className="accent-[#1a73e8]"
                        />
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Nationality Editor */}
              {editingField === 'nationality' && (
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Nationality / Citizenship
                  </label>
                  <input
                    type="text"
                    value={formNationality}
                    onChange={(e) => setFormNationality(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-[#1a73e8] focus:ring-2 focus:ring-[#1a73e8]/20 text-gray-900"
                    placeholder="American"
                    autoFocus
                  />
                  <p className="text-[11px] text-gray-500 mt-1.5">
                    Country of origin or nationality for customized dining preferences.
                  </p>
                </div>
              )}

              {/* Phone Editor */}
              {editingField === 'phone' && (
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Phone Number (Used for Delivery Calls)
                  </label>
                  <PhoneInputField
                    value={formPhone}
                    onChange={(val) => setFormPhone(val)}
                    sizeVariant="md"
                    theme="blue"
                    autoFocus
                  />
                  <p className="text-[11px] text-gray-500 mt-1.5">
                    Drivers will contact this number upon arrival.
                  </p>
                </div>
              )}

              {/* Address Editor */}
              {editingField === 'address' && (
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Primary Delivery Address
                  </label>
                  <textarea
                    rows={3}
                    value={formAddress}
                    onChange={(e) => setFormAddress(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-gray-300 rounded-xl focus:outline-none focus:border-[#1a73e8] focus:ring-2 focus:ring-[#1a73e8]/20 text-gray-900"
                    placeholder="California - United States"
                    autoFocus
                  />
                  <p className="text-[11px] text-gray-500 mt-1.5">
                    Default drop-off location pre-filled on your checkout screen.
                  </p>
                </div>
              )}

              {/* Photo Editor */}
              {editingField === 'photo' && (
                <div className="space-y-4">
                  {/* Current / Selected Avatar Preview */}
                  <div className="flex flex-col items-center justify-center p-3.5 bg-gray-50/80 rounded-2xl border border-gray-100">
                    <div className="relative">
                      <div className="w-20 h-20 rounded-full overflow-hidden bg-emerald-600 text-white font-bold flex items-center justify-center text-2xl shadow-md border-3 border-white ring-2 ring-[#1a73e8]/25">
                        {selectedAvatarUrl ? (
                          <img
                            src={selectedAvatarUrl}
                            alt="Avatar Preview"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span>{avatarLetter}</span>
                        )}
                      </div>

                      {isProcessingAvatar && (
                        <div className="absolute inset-0 bg-black/60 rounded-full flex items-center justify-center">
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        </div>
                      )}
                    </div>

                    <div className="mt-2 text-center">
                      <p className="text-xs font-semibold text-gray-800">
                        {selectedAvatarUrl ? 'Selected Profile Photo' : 'Default Monogram Photo'}
                      </p>
                      {selectedAvatarUrl && (
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedAvatarUrl('');
                            setAvatarError(null);
                          }}
                          className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-rose-600 hover:text-rose-700 hover:underline cursor-pointer"
                        >
                          <Trash2 size={12} />
                          <span>Reset to default letter</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Hidden Native File Input */}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={onFileInputChange}
                    className="hidden"
                    id="account-photo-upload"
                  />

                  {/* Upload from Folder or Gallery */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Select Photo from Folder or Gallery
                    </label>

                    <div
                      onDragOver={onDragOver}
                      onDragLeave={onDragLeave}
                      onDrop={onDrop}
                      onClick={() => fileInputRef.current?.click()}
                      className={`relative border-2 border-dashed rounded-2xl p-4 text-center cursor-pointer transition-all duration-200 group ${isDragging
                          ? 'border-[#1a73e8] bg-blue-50 ring-4 ring-[#1a73e8]/15 scale-[1.01]'
                          : 'border-gray-300 hover:border-[#1a73e8] bg-white hover:bg-blue-50/40 shadow-2xs'
                        }`}
                    >
                      <div className="flex flex-col items-center">
                        <div className="w-11 h-11 rounded-full bg-blue-50 text-[#1a73e8] flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                          <FolderOpen size={22} />
                        </div>
                        <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#1a73e8] group-hover:bg-[#1557b0] text-white text-xs font-semibold rounded-full shadow-xs transition-colors mb-1.5 pointer-events-none">
                          <Upload size={13} />
                          <span>Choose from Folder / Gallery</span>
                        </span>
                        <p className="text-xs text-gray-600 font-medium">
                          or drag and drop your photo here
                        </p>
                        <p className="text-[11px] text-gray-400 mt-0.5">
                          Supports PNG, JPG, WEBP, GIF (auto-resized for speed)
                        </p>
                      </div>
                    </div>

                    {avatarError && (
                      <div className="mt-2 p-2.5 bg-rose-50 border border-rose-200 rounded-xl flex items-center gap-2 text-xs text-rose-700">
                        <AlertCircle size={14} className="shrink-0" />
                        <span>{avatarError}</span>
                      </div>
                    )}
                  </div>



                  {/* Paste URL */}
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-600 mb-1">
                      Or Paste Image URL
                    </label>
                    <div className="relative">
                      <Link2 size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="url"
                        value={selectedAvatarUrl?.startsWith('data:') ? '' : selectedAvatarUrl}
                        onChange={(e) => {
                          setSelectedAvatarUrl(e.target.value);
                          setAvatarError(null);
                        }}
                        placeholder="https://example.com/photo.jpg"
                        className="w-full pl-8 pr-3 py-2 text-xs bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:border-[#1a73e8] focus:ring-2 focus:ring-[#1a73e8]/20"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Password Editor */}
              {editingField === 'password' && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Current Password
                    </label>
                    <input
                      type="password"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      className="w-full px-3.5 py-2 text-sm bg-white border border-gray-300 rounded-xl"
                      placeholder="••••••••"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      New Password (Min. 6 chars)
                    </label>
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full px-3.5 py-2 text-sm bg-white border border-gray-300 rounded-xl"
                      placeholder="••••••••"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Modal Actions */}
            <div className="px-6 py-3.5 bg-gray-50 border-t border-[#dadce0] flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setEditingField(null)}
                className="px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-200/70 rounded-full transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleSaveField(editingField)}
                className="px-5 py-2 bg-[#1a73e8] hover:bg-[#1557b0] text-white text-xs font-semibold rounded-full shadow-xs transition-colors cursor-pointer"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Website Standard Footer */}
      <Footer />
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
          <div className="w-8 h-8 border-3 border-emerald-600 border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <AccountPageContent />
    </Suspense>
  );
}
