export interface StoreInfo {
  id: string;
  name: string;
  nameKh?: string;
  tagline: string;
  taglineKh?: string;
  logoUrl: string;
  bannerUrl: string;
  email: string;
  ordersEmail?: string;
  phone: string;
  hotline?: string;
  addressLine: string;
  addressLineKh?: string;
  city: string;
  country: string;
  openingTime: string;
  closingTime: string;
  weekendOpeningTime?: string;
  weekendClosingTime?: string;
  deliveryFeeBase: number;
  freeDeliveryThreshold: number;
  taxRatePercent: number;
  currencyCode: string;
  currencySymbol: string;
  isAcceptingOrders: boolean;
}

export const DEFAULT_STORE_INFO: StoreInfo = {
  id: 'store-tastybyte-main',
  name: 'TastyByte Gourmet & Delivery',
  nameKh: 'តេស្ត៊ីបៃ ហ្គូមេ & សេវាដឹកជញ្ជូន',
  tagline: 'Delicious Meals, Instant Delivery & Loyalty Rewards',
  taglineKh: 'ម្ហូបឆ្ងាញ់ៗ ដឹកជញ្ជូនរហ័ស & ពិន្ទុសន្សំរង្វាន់',
  logoUrl: '/image/logo.png',
  bannerUrl: '/image/hero-banner.jpg',
  email: 'support@tastybyte.com',
  ordersEmail: 'orders@tastybyte.com',
  phone: '+855 23 999 888',
  hotline: '+855 12 345 678',
  addressLine: '#128 Preah Norodom Blvd, BKK1',
  addressLineKh: '#១២៨ មហាវិថីព្រះនរោត្តម, បឹងកេងកង១',
  city: 'Phnom Penh',
  country: 'Cambodia',
  openingTime: '08:00 AM',
  closingTime: '10:00 PM',
  weekendOpeningTime: '07:30 AM',
  weekendClosingTime: '11:00 PM',
  deliveryFeeBase: 2.5,
  freeDeliveryThreshold: 25.0,
  taxRatePercent: 10.0,
  currencyCode: 'USD',
  currencySymbol: '$',
  isAcceptingOrders: true,
};

