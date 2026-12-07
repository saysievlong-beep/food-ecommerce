'use client';

import React, { useState } from 'react';
import {
  Crown,
  Check,
  X,
  Sparkles,
  Zap,
  Gift,
  Truck,
  Coins,
  ShieldCheck,
  CreditCard,
  QrCode,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

interface VipUpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function VipUpgradeModal({ isOpen, onClose }: VipUpgradeModalProps) {
  const { user, isVip, upgradeToVip } = useAuth();
  const { isKhmer } = useLanguage();

  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('monthly');
  const [selectedPayment, setSelectedPayment] = useState<string>('ABA PAY (KHQR)');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const planFee = selectedPlan === 'monthly' ? 9.99 : 89.99;
  const bonusPoints = selectedPlan === 'monthly' ? 100 : 300;

  const handleConfirmPayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      upgradeToVip(selectedPlan, selectedPayment);
      setIsProcessing(false);
      setIsSuccess(true);
    }, 1200);
  };

  const handleFinish = () => {
    setIsSuccess(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
    >
      <div
        className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden border border-amber-300/60 max-h-[92vh] flex flex-col animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* MODAL HEADER WITH GOLDEN GRADIENT */}
        <div className="relative bg-gradient-to-br from-amber-500 via-amber-600 to-yellow-600 text-white px-5 sm:px-6 py-5 sm:py-6 shrink-0 overflow-hidden">
          <div className="absolute -top-12 -right-12 w-36 h-36 bg-yellow-300/30 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-12 -left-12 w-36 h-36 bg-amber-400/30 rounded-full blur-2xl pointer-events-none" />

          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/15 hover:bg-black/30 text-white transition active:scale-95 cursor-pointer z-10"
            title="Close"
          >
            <X size={18} />
          </button>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/20 backdrop-blur-md border border-white/25 text-amber-100 text-xs font-bold mb-2.5">
              <Crown size={14} className="text-yellow-300 fill-yellow-300" />
              <span>{isKhmer ? 'សមាជិកភាពពិសេស VIP' : 'VIP Membership Privileges'}</span>
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
              <span>{isKhmer ? 'ដំឡើងទៅជាសមាជិក VIP' : 'Upgrade to VIP Member'}</span>
              <Sparkles size={20} className="text-yellow-200" />
            </h2>

            <p className="text-xs sm:text-sm text-amber-100/90 mt-1 leading-relaxed">
              {isKhmer
                ? 'បង់ថ្លៃសមាជិកភាពដើម្បីទទួលបានការដឹកជញ្ជូនឥតគិតថ្លៃ ពិន្ទុគុណនឹង២ និងប័ណ្ណបញ្ចុះតម្លៃ ៥០% ភ្លាមៗ!'
                : 'Pay the membership fee to unlock 100% Free Delivery, 2x Reward Points, and instant 50% VIP vouchers!'}
            </p>
          </div>
        </div>

        {/* MODAL BODY (SCROLLABLE) */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1">
          {/* SUCCESS CELEBRATION STATE */}
          {isSuccess ? (
            <div className="py-6 text-center space-y-4 animate-fadeIn">
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-tr from-amber-400 to-yellow-300 text-slate-950 flex items-center justify-center shadow-lg animate-bounce">
                <Crown size={32} className="fill-slate-950" />
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-black text-gray-900">
                  {isKhmer ? '🎉 អបអរសាទរ! អ្នកគឺជាសមាជិក VIP' : '🎉 Congratulations! You are VIP'}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-1 max-w-sm mx-auto">
                  {isKhmer
                    ? `ការទូទាត់ $${planFee.toFixed(2)} បានជោគជ័យ! ពិន្ទុបន្ថែម +${bonusPoints} PTS និងប័ណ្ណបញ្ចុះតម្លៃ ៥០% ត្រូវបានបន្ថែមទៅគណនីរបស់អ្នក។`
                    : `Payment of $${planFee.toFixed(2)} successful! +${bonusPoints} Bonus PTS and 50% OFF VIP voucher are now active in your account.`}
                </p>
              </div>

              {/* VIP Benefits Unlocked Pill Box */}
              <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-4 text-left space-y-2 text-xs">
                <div className="flex items-center gap-2 text-amber-900 font-bold">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                  <span>{isKhmer ? 'ការដឹកជញ្ជូនឥតគិតថ្លៃគ្រប់ការកុម្ម៉ង់ (Free Delivery)' : '100% FREE Delivery on all food orders'}</span>
                </div>
                <div className="flex items-center gap-2 text-amber-900 font-bold">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                  <span>{isKhmer ? 'ទទួលបានពិន្ទុសន្សំគុណនឹង ២ (2x Points)' : 'Double Reward Points (2x PTS) on every order'}</span>
                </div>
                <div className="flex items-center gap-2 text-amber-900 font-bold">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                  <span>{isKhmer ? 'ប័ណ្ណបញ្ចុះតម្លៃ VIP ៥០% ពិសេស' : 'Instant 50% OFF VIP Welcome Voucher'}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleFinish}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-slate-950 font-black text-sm shadow-md transition-all active:scale-95 cursor-pointer"
              >
                {isKhmer ? 'ចាប់ផ្តើមកុម្ម៉ង់ជាមួយ VIP' : 'Start Enjoying VIP Perks'}
              </button>
            </div>
          ) : (
            <>
              {/* CURRENT TIER BADGE */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-slate-500 block">
                    {isKhmer ? 'កម្រិតសមាជិកបច្ចុប្បន្ន' : 'Current Membership Level'}
                  </span>
                  <strong className="text-sm font-bold text-slate-800 flex items-center gap-1.5 mt-0.5">
                    {isVip ? (
                      <span className="text-amber-600 flex items-center gap-1 font-black">
                        <Crown size={14} className="fill-amber-500" />
                        {isKhmer ? 'សមាជិក VIP (Active)' : 'VIP Member (Active)'}
                      </span>
                    ) : (
                      <span className="text-slate-700">
                        {isKhmer ? 'សមាជិកធម្មតា (Normal Member)' : 'Normal Member'}
                      </span>
                    )}
                  </strong>
                </div>

                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {user?.rewardPoints ?? 0} {isKhmer ? 'ពិន្ទុ' : 'pts'}
                </span>
              </div>

              {/* MEMBERSHIP FEE PLAN SELECTOR */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-900 block uppercase tracking-wide">
                  {isKhmer ? 'ជ្រើសរើសកញ្ចប់ថ្លៃសមាជិកភាព' : 'Select Membership Fee Plan'}
                </label>

                <div className="grid grid-cols-2 gap-3">
                  {/* Monthly Plan */}
                  <div
                    onClick={() => setSelectedPlan('monthly')}
                    className={`relative p-3.5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                      selectedPlan === 'monthly'
                        ? 'border-amber-500 bg-amber-50/50 shadow-xs'
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-gray-900">
                          {isKhmer ? 'ប្រចាំខែ' : 'Monthly VIP'}
                        </span>
                        {selectedPlan === 'monthly' && (
                          <div className="w-4 h-4 rounded-full bg-amber-500 text-white flex items-center justify-center">
                            <Check size={11} strokeWidth={3} />
                          </div>
                        )}
                      </div>
                      <div className="mt-2">
                        <span className="text-xl font-black text-gray-900 font-mono">$9.99</span>
                        <span className="text-[11px] text-gray-500"> / {isKhmer ? 'ខែ' : 'mo'}</span>
                      </div>
                    </div>
                    <p className="text-[10px] text-emerald-700 font-bold mt-2">
                      +{bonusPoints} {isKhmer ? 'ពិន្ទុបន្ថែម' : 'Bonus PTS'}
                    </p>
                  </div>

                  {/* Annual Plan */}
                  <div
                    onClick={() => setSelectedPlan('yearly')}
                    className={`relative p-3.5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                      selectedPlan === 'yearly'
                        ? 'border-amber-500 bg-amber-50/50 shadow-xs'
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                    <span className="absolute -top-2.5 right-3 text-[9px] font-black uppercase tracking-wider bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-2 py-0.5 rounded-full shadow-2xs">
                      {isKhmer ? 'សន្សំ ២៥%' : 'SAVE 25%'}
                    </span>
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-gray-900">
                          {isKhmer ? 'ប្រចាំឆ្នាំ' : 'Annual VIP'}
                        </span>
                        {selectedPlan === 'yearly' && (
                          <div className="w-4 h-4 rounded-full bg-amber-500 text-white flex items-center justify-center">
                            <Check size={11} strokeWidth={3} />
                          </div>
                        )}
                      </div>
                      <div className="mt-2">
                        <span className="text-xl font-black text-gray-900 font-mono">$89.99</span>
                        <span className="text-[11px] text-gray-500"> / {isKhmer ? 'ឆ្នាំ' : 'yr'}</span>
                      </div>
                    </div>
                    <p className="text-[10px] text-emerald-700 font-bold mt-2">
                      +300 {isKhmer ? 'ពិន្ទុបន្ថែម' : 'Bonus PTS'}
                    </p>
                  </div>
                </div>
              </div>

              {/* VIP PERKS COMPARISON LIST */}
              <div className="space-y-2.5">
                <label className="text-xs font-bold text-gray-900 block uppercase tracking-wide">
                  {isKhmer ? 'អត្ថប្រយោជន៍សមាជិក VIP របស់អ្នក' : 'Your VIP Member Benefits'}
                </label>

                <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-3.5 space-y-2 text-xs">
                  <div className="flex items-center gap-2.5">
                    <div className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                      <Truck size={13} />
                    </div>
                    <span className="text-slate-800 font-medium">
                      <strong>{isKhmer ? 'ការដឹកជញ្ជូនឥតគិតថ្លៃ ១០០%' : '100% Free Delivery'}</strong>
                      {isKhmer ? ' លើគ្រប់មុខម្ហូបគ្មានកំណត់អប្បបរមា' : ' on all orders, no minimum purchase required'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <div className="w-6 h-6 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                      <Coins size={13} />
                    </div>
                    <span className="text-slate-800 font-medium">
                      <strong>{isKhmer ? 'ពិន្ទុសន្សំគុណនឹង ២ (2x Points)' : 'Double Reward Points'}</strong>
                      {isKhmer ? ' រាល់ $10 ទទួលបាន 4 ពិន្ទុ ($5 = 2 pts)' : ' on every dollar spent to redeem food vouchers faster'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <div className="w-6 h-6 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
                      <Gift size={13} />
                    </div>
                    <span className="text-slate-800 font-medium">
                      <strong>{isKhmer ? 'ប័ណ្ណបញ្ចុះតម្លៃ VIP ៥០% ផ្តាច់មុខ' : 'Exclusive 50% OFF VIP Voucher'}</strong>
                      {isKhmer ? ' ដោះសោរង្វាន់ពិសេសពាក់កណ្តាលតម្លៃ' : ' immediately added to your rewards wallet'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <div className="w-6 h-6 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                      <Zap size={13} />
                    </div>
                    <span className="text-slate-800 font-medium">
                      <strong>{isKhmer ? 'អាទិភាពផ្ទះបាយ & ដឹកជញ្ជូនលឿន' : 'Priority Kitchen Preparation'}</strong>
                      {isKhmer ? ' ចុងភៅរៀបចំភ្លាមៗ មិនបាច់រង់ចាំយូរ' : ' and fast-track courier dispatch'}
                    </span>
                  </div>
                </div>
              </div>

              {/* PAYMENT METHOD SELECTOR */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-900 block uppercase tracking-wide">
                  {isKhmer ? 'ជ្រើសរើសវិធីសាស្ត្រទូទាត់' : 'Payment Method'}
                </label>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  {[
                    { id: 'ABA PAY (KHQR)', label: 'ABA PAY (KHQR)', icon: QrCode },
                    { id: 'Credit Card', label: 'Credit Card (Visa)', icon: CreditCard },
                  ].map((pm) => {
                    const Icon = pm.icon;
                    const isSelected = selectedPayment === pm.id;
                    return (
                      <button
                        key={pm.id}
                        type="button"
                        onClick={() => setSelectedPayment(pm.id)}
                        className={`p-3 rounded-xl border flex items-center gap-2 text-left transition cursor-pointer ${
                          isSelected
                            ? 'border-emerald-600 bg-emerald-50 text-emerald-950 font-bold ring-1 ring-emerald-600'
                            : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                        }`}
                      >
                        <Icon size={16} className={isSelected ? 'text-emerald-700' : 'text-gray-500'} />
                        <span className="truncate">{pm.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ACTION PAY BUTTON */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleConfirmPayment}
                  disabled={isProcessing}
                  className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-500 hover:from-amber-600 hover:to-yellow-600 text-slate-950 font-black text-sm shadow-md transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {isProcessing ? (
                    <span className="inline-flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                      <span>{isKhmer ? 'កំពុងដំណើរការទូទាត់...' : 'Processing Membership Fee...'}</span>
                    </span>
                  ) : (
                    <>
                      <Crown size={16} className="fill-slate-950" />
                      <span>
                        {isKhmer
                          ? `បង់ $${planFee.toFixed(2)} & ធ្វើឱ្យ VIP សកម្ម`
                          : `Pay $${planFee.toFixed(2)} & Activate VIP Member`}
                      </span>
                      <ArrowRight size={15} />
                    </>
                  )}
                </button>

                <p className="text-[11px] text-gray-400 text-center mt-2 flex items-center justify-center gap-1.5">
                  <ShieldCheck size={13} className="text-emerald-600" />
                  <span>{isKhmer ? 'ទូទាត់ដោយសុវត្ថិភាព ២៥៦-ប៊ីត • អាចបោះបង់បានគ្រប់ពេល' : '256-Bit Encrypted Payment • Cancel anytime'}</span>
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
