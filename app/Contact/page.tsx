"use client";

import { useState } from "react";
import TopBar from "../components/topbar";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  MessageSquare,
  Sparkles,
  HelpCircle,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function ContactPage() {
  const { t, isKhmer } = useLanguage();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "General Inquiry",
        message: "",
      });
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
      <div>
        <TopBar />
        <Navbar />

        {/* Hero Section */}
        <div className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-800 text-white py-10 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-semibold text-emerald-200 border border-white/15 mb-3">
              <Sparkles size={14} className="text-amber-300" />
              <span>{isKhmer ? "យើងនៅទីនេះដើម្បីអ្នក" : "We Are Here For You"}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {isKhmer ? "ទំនាក់ទំនងមកកាន់ TastyByte" : "Get in Touch with TastyByte"}
            </h1>
            <p className="mt-2 text-sm text-emerald-100/90 max-w-xl mx-auto">
              {isKhmer
                ? "មានសំណួរអំពីការកុម្ម៉ង់ ការកក់តុ ឬសេវាកម្មរៀបចំកម្មវិធីមែនទេ? ផ្ញើសារមកយើងឥឡូវនេះ!"
                : "Have a question about your order, table reservations, or catering services? Send us a message!"}
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT COLUMN: Contact Information Cards (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {isKhmer ? "ព័ត៌មានទំនាក់ទំនង" : "Contact Information"}
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  {isKhmer
                    ? "ទាក់ទងមកយើងដោយផ្ទាល់ ឬមកកាន់ភោជនីយដ្ឋានចម្បងរបស់យើង។"
                    : "Reach out to us directly or visit our flagship restaurant."}
                </p>
              </div>

              {/* Info Cards */}
              <div className="space-y-3">
                {/* Address */}
                <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs flex items-start gap-3.5 hover:border-emerald-300 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wide">
                      {isKhmer ? "ទីតាំងរបស់យើង" : "Our Location"}
                    </h4>
                    <p className="text-xs text-gray-600 mt-0.5 leading-relaxed">
                      {isKhmer
                        ? "#១២៨ មហាវិថីព្រះនរោត្តម, បឹងកេងកង១, រាជធានីភ្នំពេញ, កម្ពុជា"
                        : "#128 Preah Norodom Blvd, BKK1, Phnom Penh, Cambodia"}
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs flex items-start gap-3.5 hover:border-emerald-300 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wide">
                      {isKhmer ? "លេខទូរស័ព្ទ & ខ្សែទូរស័ព្ទទាន់ហេតុការណ៍" : "Phone & Hotline"}
                    </h4>
                    <p className="text-xs text-gray-600 mt-0.5 font-mono">
                      +855 23 999 888 / +855 12 345 678
                    </p>
                    <span className="text-[11px] text-emerald-600 font-semibold block mt-0.5">
                      {isKhmer
                        ? "សេវាគាំទ្រការដឹកជញ្ជូន ២៤/៧ ឥតគិតថ្លៃ"
                        : "Toll-free 24/7 delivery support"}
                    </span>
                  </div>
                </div>

                {/* Email */}
                <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs flex items-start gap-3.5 hover:border-emerald-300 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wide">
                      {isKhmer ? "អាសយដ្ឋានអ៊ីមែល" : "Email Address"}
                    </h4>
                    <p className="text-xs text-gray-600 mt-0.5">
                      support@tastybyte.com
                    </p>
                    <p className="text-xs text-gray-600">
                      orders@tastybyte.com
                    </p>
                  </div>
                </div>

                {/* Opening Hours */}
                <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-xs flex items-start gap-3.5 hover:border-emerald-300 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <Clock size={20} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wide">
                      {isKhmer ? "ម៉ោងបើកបម្រើការ" : "Opening Hours"}
                    </h4>
                    <div className="text-xs text-gray-600 mt-0.5 space-y-0.5">
                      <div className="flex justify-between gap-4">
                        <span>{isKhmer ? "ច័ន្ទ – សុក្រ៖" : "Monday – Friday:"}</span>
                        <span className="font-semibold text-gray-800">
                          {isKhmer ? "៨:០០ ព្រឹក – ១០:៣០ យប់" : "8:00 AM – 10:30 PM"}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span>{isKhmer ? "សៅរ៍ – អាទិត្យ៖" : "Saturday – Sunday:"}</span>
                        <span className="font-semibold text-gray-800">
                          {isKhmer ? "៧:៣០ ព្រឹក – ១១:០០ យប់" : "7:30 AM – 11:00 PM"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick FAQ note */}
              <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 text-xs text-emerald-900 flex items-start gap-2.5">
                <HelpCircle size={16} className="text-emerald-700 shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <strong>{isKhmer ? "ត្រូវការតាមដានការកុម្ម៉ង់ភ្លាមៗមែនទេ?" : "Need instant order tracking?"}</strong>{" "}
                  {isKhmer
                    ? "អ្នកក៏អាចតាមដានម្ហូបរបស់អ្នកផ្ទាល់នៅលើទំព័រមុខម្ហូបផងដែរ។"
                    : "You can also track your food live using our Order Sidebar on the Food page."}
                </p>
              </div>
            </div>

            {/* RIGHT COLUMN: Simple Contact Form (7 cols) */}
            <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <MessageSquare size={20} className="text-emerald-600" />
                  <span>{isKhmer ? "ផ្ញើសារមកកាន់យើង" : "Send Us a Message"}</span>
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  {isKhmer
                    ? "សូមបំពេញទម្រង់សាមញ្ញខាងក្រោម ហើយក្រុមការងារយើងនឹងឆ្លើយតបមកអ្នកក្នុងរយៈពេល ២ ម៉ោង។"
                    : "Fill out the simple form below and our team will get back to you within 2 hours."}
                </p>
              </div>

              {isSuccess && (
                <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-center gap-3 animate-fadeIn">
                  <CheckCircle2 size={20} className="text-emerald-600 shrink-0" />
                  <div className="text-xs">
                    <p className="font-bold">
                      {isKhmer ? "សូមអរគុណសម្រាប់ការទាក់ទងមកយើង!" : "Thank you for reaching out!"}
                    </p>
                    <p className="text-emerald-700 mt-0.5">
                      {isKhmer
                        ? "សាររបស់អ្នកត្រូវបានទទួល។ យើងនឹងទាក់ទងមកអ្នកក្នុងពេលឆាប់ៗនេះ។"
                        : "Your message has been received. We will contact you shortly."}
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      {isKhmer ? "ឈ្មោះពេញរបស់អ្នក" : "Your Full Name"}{" "}
                      <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={isKhmer ? "ឧ. សុខ ចិន្តា" : "e.g. John Doe"}
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 text-xs bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-gray-800"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      {isKhmer ? "អាសយដ្ឋានអ៊ីមែល" : "Email Address"}{" "}
                      <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder={isKhmer ? "ឧ. sok@example.com" : "e.g. john@example.com"}
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 text-xs bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-gray-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      {isKhmer ? "លេខទូរស័ព្ទ (មិនបង្ខំ)" : "Phone Number (Optional)"}
                    </label>
                    <input
                      type="tel"
                      placeholder={isKhmer ? "ឧ. +855 12 345 678" : "e.g. +855 12 345 678"}
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 text-xs bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-gray-800"
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      {isKhmer ? "ប្រធានបទសាកសួរ" : "Inquiry Topic"}
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 text-xs bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-gray-800 cursor-pointer"
                    >
                      <option value="General Inquiry">
                        {isKhmer ? "ការសាកសួរទូទៅ" : "General Inquiry"}
                      </option>
                      <option value="Food Order & Delivery">
                        {isKhmer ? "ការកុម្ម៉ង់ & ការដឹកជញ្ជូន" : "Food Order & Delivery"}
                      </option>
                      <option value="Table Reservation">
                        {isKhmer ? "ការកក់តុ" : "Table Reservation"}
                      </option>
                      <option value="Catering & Events">
                        {isKhmer ? "សេវាកម្មកម្មវិធី & ពិធីជប់លៀង" : "Catering & Events"}
                      </option>
                      <option value="Feedback & Suggestions">
                        {isKhmer ? "មតិកែលម្អ & ការផ្តល់យោបល់" : "Feedback & Suggestions"}
                      </option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    {isKhmer ? "សាររបស់អ្នក" : "Your Message"}{" "}
                    <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder={
                      isKhmer
                        ? "តើយើងអាចជួយអ្នកយ៉ាងដូចម្តេច? សូមសរសេរសំណួរ ឬសំណើរបស់អ្នកនៅទីនេះ..."
                        : "How can we help you today? Write your question or request here..."
                    }
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-xs bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-gray-800 resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-2 active:scale-[0.99] cursor-pointer"
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>{isKhmer ? "កំពុងផ្ញើសារ..." : "Sending Message..."}</span>
                    </div>
                  ) : (
                    <>
                      <Send size={15} />
                      <span>{isKhmer ? "ផ្ញើសារ" : "Send Message"}</span>
                    </>
                  )}
                </button>
              </form>
            </div>

          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
