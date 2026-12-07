'use client';

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  useCallback,
  useMemo,
  useSyncExternalStore,
} from 'react';
import {
  TRANSLATIONS as WEBSITE_TRANSLATIONS,
  Language,
  FOOD_TRANSLATIONS,
} from '../i18n/translations';

export interface CountryLanguage {
  code: string;
  country: string;
  countryKh: string;
  language: string;
  nativeName: string;
  flag: string;
  currency: string;
  currencySymbol: string;
  region: 'Asia' | 'Europe' | 'Americas' | 'Middle East' | 'Africa' | 'Oceania';
}

export const COUNTRY_LANGUAGES: CountryLanguage[] = [
  {
    code: 'en-US',
    country: 'United States',
    countryKh: 'សហរដ្ឋអាមេរិក',
    language: 'English',
    nativeName: 'English (US)',
    flag: '🇺🇸',
    currency: 'USD',
    currencySymbol: '$',
    region: 'Americas',
  },
  {
    code: 'km-KH',
    country: 'Cambodia',
    countryKh: 'កម្ពុជា',
    language: 'Khmer',
    nativeName: 'ភាសាខ្មែរ',
    flag: '🇰🇭',
    currency: 'KHR',
    currencySymbol: '៛',
    region: 'Asia',
  },
  {
    code: 'zh-CN',
    country: 'China',
    countryKh: 'ចិន',
    language: 'Chinese (Simplified)',
    nativeName: '中文 (简体)',
    flag: '🇨🇳',
    currency: 'CNY',
    currencySymbol: '¥',
    region: 'Asia',
  },
  {
    code: 'ja-JP',
    country: 'Japan',
    countryKh: 'ជប៉ុន',
    language: 'Japanese',
    nativeName: '日本語',
    flag: '🇯🇵',
    currency: 'JPY',
    currencySymbol: '¥',
    region: 'Asia',
  },
  {
    code: 'ko-KR',
    country: 'South Korea',
    countryKh: 'កូរ៉េខាងត្បូង',
    language: 'Korean',
    nativeName: '한국어',
    flag: '🇰🇷',
    currency: 'KRW',
    currencySymbol: '₩',
    region: 'Asia',
  },
  {
    code: 'th-TH',
    country: 'Thailand',
    countryKh: 'ថៃ',
    language: 'Thai',
    nativeName: 'ภาษาไทย',
    flag: '🇹🇭',
    currency: 'THB',
    currencySymbol: '฿',
    region: 'Asia',
  },
  {
    code: 'fr-FR',
    country: 'France',
    countryKh: 'បារាំង',
    language: 'French',
    nativeName: 'Français',
    flag: '🇫🇷',
    currency: 'EUR',
    currencySymbol: '€',
    region: 'Europe',
  },
  {
    code: 'vi-VN',
    country: 'Vietnam',
    countryKh: 'វៀតណាម',
    language: 'Vietnamese',
    nativeName: 'Tiếng Việt',
    flag: '🇻🇳',
    currency: 'VND',
    currencySymbol: '₫',
    region: 'Asia',
  },
  {
    code: 'en-SG',
    country: 'Singapore',
    countryKh: 'សិង្ហបុរី',
    language: 'English',
    nativeName: 'English (Singapore)',
    flag: '🇸🇬',
    currency: 'SGD',
    currencySymbol: 'S$',
    region: 'Asia',
  },
  {
    code: 'ms-MY',
    country: 'Malaysia',
    countryKh: 'ម៉ាឡេស៊ី',
    language: 'Malay',
    nativeName: 'Bahasa Melayu',
    flag: '🇲🇾',
    currency: 'MYR',
    currencySymbol: 'RM',
    region: 'Asia',
  },
  {
    code: 'id-ID',
    country: 'Indonesia',
    countryKh: 'ឥណ្ឌូនេស៊ី',
    language: 'Indonesian',
    nativeName: 'Bahasa Indonesia',
    flag: '🇮🇩',
    currency: 'IDR',
    currencySymbol: 'Rp',
    region: 'Asia',
  },
  {
    code: 'fil-PH',
    country: 'Philippines',
    countryKh: 'ហ្វីលីពីន',
    language: 'Filipino',
    nativeName: 'Filipino / Tagalog',
    flag: '🇵🇭',
    currency: 'PHP',
    currencySymbol: '₱',
    region: 'Asia',
  },
  {
    code: 'my-MM',
    country: 'Myanmar',
    countryKh: 'មីយ៉ាន់ម៉ា',
    language: 'Burmese',
    nativeName: 'မြန်မာစာ',
    flag: '🇲🇲',
    currency: 'MMK',
    currencySymbol: 'K',
    region: 'Asia',
  },
  {
    code: 'lo-LA',
    country: 'Laos',
    countryKh: 'ឡាវ',
    language: 'Lao',
    nativeName: 'ພາສາລາວ',
    flag: '🇱🇦',
    currency: 'LAK',
    currencySymbol: '₭',
    region: 'Asia',
  },
  {
    code: 'ms-BN',
    country: 'Brunei',
    countryKh: 'ប្រ៊ុយណេ',
    language: 'Malay',
    nativeName: 'Bahasa Melayu (Brunei)',
    flag: '🇧🇳',
    currency: 'BND',
    currencySymbol: 'B$',
    region: 'Asia',
  },

  // East Asia
  {
    code: 'zh-TW',
    country: 'Taiwan',
    countryKh: 'តៃវ៉ាន់',
    language: 'Traditional Chinese',
    nativeName: '繁體中文',
    flag: '🇹🇼',
    currency: 'TWD',
    currencySymbol: 'NT$',
    region: 'Asia',
  },
  {
    code: 'zh-HK',
    country: 'Hong Kong',
    countryKh: 'ហុងកុង',
    language: 'Cantonese',
    nativeName: '廣東話',
    flag: '🇭🇰',
    currency: 'HKD',
    currencySymbol: 'HK$',
    region: 'Asia',
  },
  {
    code: 'mn-MN',
    country: 'Mongolia',
    countryKh: 'ម៉ុងហ្គោលី',
    language: 'Mongolian',
    nativeName: 'Монгол хэл',
    flag: '🇲🇳',
    currency: 'MNT',
    currencySymbol: '₮',
    region: 'Asia',
  },

  // South Asia
  {
    code: 'hi-IN',
    country: 'India',
    countryKh: 'ឥណ្ឌា',
    language: 'Hindi',
    nativeName: 'हिन्दी',
    flag: '🇮🇳',
    currency: 'INR',
    currencySymbol: '₹',
    region: 'Asia',
  },
  {
    code: 'en-IN',
    country: 'India (English)',
    countryKh: 'ឥណ្ឌា (អង់គ្លេស)',
    language: 'Indian English',
    nativeName: 'English (India)',
    flag: '🇮🇳',
    currency: 'INR',
    currencySymbol: '₹',
    region: 'Asia',
  },
  {
    code: 'ur-PK',
    country: 'Pakistan',
    countryKh: 'ប៉ាគីស្ថាន',
    language: 'Urdu',
    nativeName: 'اردو',
    flag: '🇵🇰',
    currency: 'PKR',
    currencySymbol: 'Rs',
    region: 'Asia',
  },
  {
    code: 'bn-BD',
    country: 'Bangladesh',
    countryKh: 'បង់ក្លាដែស',
    language: 'Bengali',
    nativeName: 'বাংলা',
    flag: '🇧🇩',
    currency: 'BDT',
    currencySymbol: '৳',
    region: 'Asia',
  },
  {
    code: 'si-LK',
    country: 'Sri Lanka',
    countryKh: 'ស្រីលង្កា',
    language: 'Sinhala',
    nativeName: 'සිංහල',
    flag: '🇱🇰',
    currency: 'LKR',
    currencySymbol: 'Rs',
    region: 'Asia',
  },
  {
    code: 'ne-NP',
    country: 'Nepal',
    countryKh: 'នេប៉ាល់',
    language: 'Nepali',
    nativeName: 'नेपाली',
    flag: '🇳🇵',
    currency: 'NPR',
    currencySymbol: 'रू',
    region: 'Asia',
  },

  // Middle East & West Asia
  {
    code: 'ar-AE',
    country: 'United Arab Emirates',
    countryKh: 'អេមីរ៉ាត់អារ៉ាប់រួម',
    language: 'Arabic',
    nativeName: 'العربية (الإمارات)',
    flag: '🇦🇪',
    currency: 'AED',
    currencySymbol: 'AED',
    region: 'Middle East',
  },
  {
    code: 'ar-SA',
    country: 'Saudi Arabia',
    countryKh: 'អារ៉ាប៊ីសាអ៊ូឌីត',
    language: 'Arabic',
    nativeName: 'العربية (السعودية)',
    flag: '🇸🇦',
    currency: 'SAR',
    currencySymbol: 'SAR',
    region: 'Middle East',
  },
  {
    code: 'ar-QA',
    country: 'Qatar',
    countryKh: 'កាតា',
    language: 'Arabic',
    nativeName: 'العربية (قطر)',
    flag: '🇶🇦',
    currency: 'QAR',
    currencySymbol: 'QAR',
    region: 'Middle East',
  },
  {
    code: 'ar-KW',
    country: 'Kuwait',
    countryKh: 'គុយវ៉ែត',
    language: 'Arabic',
    nativeName: 'العربية (الكويت)',
    flag: '🇰🇼',
    currency: 'KWD',
    currencySymbol: 'KWD',
    region: 'Middle East',
  },
  {
    code: 'ar-OM',
    country: 'Oman',
    countryKh: 'អូម៉ង់',
    language: 'Arabic',
    nativeName: 'العربية (عمان)',
    flag: '🇴🇲',
    currency: 'OMR',
    currencySymbol: 'OMR',
    region: 'Middle East',
  },
  {
    code: 'ar-BH',
    country: 'Bahrain',
    countryKh: 'បារ៉ែន',
    language: 'Arabic',
    nativeName: 'العربية (البحرين)',
    flag: '🇧🇭',
    currency: 'BHD',
    currencySymbol: 'BHD',
    region: 'Middle East',
  },
  {
    code: 'he-IL',
    country: 'Israel',
    countryKh: 'អ៊ីស្រាអែល',
    language: 'Hebrew',
    nativeName: 'עברית',
    flag: '🇮🇱',
    currency: 'ILS',
    currencySymbol: '₪',
    region: 'Middle East',
  },
  {
    code: 'tr-TR',
    country: 'Turkey',
    countryKh: 'តួកគី',
    language: 'Turkish',
    nativeName: 'Türkçe',
    flag: '🇹🇷',
    currency: 'TRY',
    currencySymbol: '₺',
    region: 'Middle East',
  },
  {
    code: 'fa-IR',
    country: 'Iran',
    countryKh: 'អ៊ីរ៉ង់',
    language: 'Persian',
    nativeName: 'فارسی',
    flag: '🇮🇷',
    currency: 'IRR',
    currencySymbol: '﷼',
    region: 'Middle East',
  },
  {
    code: 'kk-KZ',
    country: 'Kazakhstan',
    countryKh: 'កាហ្សាក់ស្ថាន',
    language: 'Kazakh',
    nativeName: 'Қазақ тілі',
    flag: '🇰🇿',
    currency: 'KZT',
    currencySymbol: '₸',
    region: 'Asia',
  },
  {
    code: 'uz-UZ',
    country: 'Uzbekistan',
    countryKh: 'អ៊ូសបេគីស្ថាន',
    language: 'Uzbek',
    nativeName: 'Oʻzbekcha',
    flag: '🇺🇿',
    currency: 'UZS',
    currencySymbol: 'soʻm',
    region: 'Asia',
  },

  // Europe
  {
    code: 'en-GB',
    country: 'United Kingdom',
    countryKh: 'ចក្រភពអង់គ្លេស',
    language: 'English (UK)',
    nativeName: 'English (UK)',
    flag: '🇬🇧',
    currency: 'GBP',
    currencySymbol: '£',
    region: 'Europe',
  },
  {
    code: 'de-DE',
    country: 'Germany',
    countryKh: 'អាល្លឺម៉ង់',
    language: 'German',
    nativeName: 'Deutsch',
    flag: '🇩🇪',
    currency: 'EUR',
    currencySymbol: '€',
    region: 'Europe',
  },
  {
    code: 'it-IT',
    country: 'Italy',
    countryKh: 'អ៊ីតាលី',
    language: 'Italian',
    nativeName: 'Italiano',
    flag: '🇮🇹',
    currency: 'EUR',
    currencySymbol: '€',
    region: 'Europe',
  },
  {
    code: 'es-ES',
    country: 'Spain',
    countryKh: 'អេស្ប៉ាញ',
    language: 'Spanish',
    nativeName: 'Español',
    flag: '🇪🇸',
    currency: 'EUR',
    currencySymbol: '€',
    region: 'Europe',
  },
  {
    code: 'pt-PT',
    country: 'Portugal',
    countryKh: 'ព័រទុយហ្គាល់',
    language: 'Portuguese',
    nativeName: 'Português',
    flag: '🇵🇹',
    currency: 'EUR',
    currencySymbol: '€',
    region: 'Europe',
  },
  {
    code: 'nl-NL',
    country: 'Netherlands',
    countryKh: 'ហូឡង់',
    language: 'Dutch',
    nativeName: 'Nederlands',
    flag: '🇳🇱',
    currency: 'EUR',
    currencySymbol: '€',
    region: 'Europe',
  },
  {
    code: 'nl-BE',
    country: 'Belgium',
    countryKh: 'បែលហ្ស៊ិក',
    language: 'Dutch & French',
    nativeName: 'Nederlands / Français',
    flag: '🇧🇪',
    currency: 'EUR',
    currencySymbol: '€',
    region: 'Europe',
  },
  {
    code: 'de-CH',
    country: 'Switzerland',
    countryKh: 'ស្វីស',
    language: 'Swiss German',
    nativeName: 'Deutsch (Schweiz)',
    flag: '🇨🇭',
    currency: 'CHF',
    currencySymbol: 'CHF',
    region: 'Europe',
  },
  {
    code: 'de-AT',
    country: 'Austria',
    countryKh: 'អូទ្រីស',
    language: 'Austrian German',
    nativeName: 'Deutsch (Österreich)',
    flag: '🇦🇹',
    currency: 'EUR',
    currencySymbol: '€',
    region: 'Europe',
  },
  {
    code: 'sv-SE',
    country: 'Sweden',
    countryKh: 'ស៊ុយអែត',
    language: 'Swedish',
    nativeName: 'Svenska',
    flag: '🇸🇪',
    currency: 'SEK',
    currencySymbol: 'kr',
    region: 'Europe',
  },
  {
    code: 'no-NO',
    country: 'Norway',
    countryKh: 'ន័រវែស',
    language: 'Norwegian',
    nativeName: 'Norsk',
    flag: '🇳🇴',
    currency: 'NOK',
    currencySymbol: 'kr',
    region: 'Europe',
  },
  {
    code: 'da-DK',
    country: 'Denmark',
    countryKh: 'ដាណឺម៉ាក',
    language: 'Danish',
    nativeName: 'Dansk',
    flag: '🇩🇰',
    currency: 'DKK',
    currencySymbol: 'kr',
    region: 'Europe',
  },
  {
    code: 'fi-FI',
    country: 'Finland',
    countryKh: 'ហ្វាំងឡង់',
    language: 'Finnish',
    nativeName: 'Suomi',
    flag: '🇫🇮',
    currency: 'EUR',
    currencySymbol: '€',
    region: 'Europe',
  },
  {
    code: 'pl-PL',
    country: 'Poland',
    countryKh: 'ប៉ូឡូញ',
    language: 'Polish',
    nativeName: 'Polski',
    flag: '🇵🇱',
    currency: 'PLN',
    currencySymbol: 'zł',
    region: 'Europe',
  },
  {
    code: 'cs-CZ',
    country: 'Czech Republic',
    countryKh: 'សាធារណរដ្ឋឆែក',
    language: 'Czech',
    nativeName: 'Čeština',
    flag: '🇨🇿',
    currency: 'CZK',
    currencySymbol: 'Kč',
    region: 'Europe',
  },
  {
    code: 'el-GR',
    country: 'Greece',
    countryKh: 'ក្រិក',
    language: 'Greek',
    nativeName: 'Ελληνικά',
    flag: '🇬🇷',
    currency: 'EUR',
    currencySymbol: '€',
    region: 'Europe',
  },
  {
    code: 'en-IE',
    country: 'Ireland',
    countryKh: 'អៀរឡង់',
    language: 'English',
    nativeName: 'English (Ireland)',
    flag: '🇮🇪',
    currency: 'EUR',
    currencySymbol: '€',
    region: 'Europe',
  },
  {
    code: 'hu-HU',
    country: 'Hungary',
    countryKh: 'ហុងគ្រី',
    language: 'Hungarian',
    nativeName: 'Magyar',
    flag: '🇭🇺',
    currency: 'HUF',
    currencySymbol: 'Ft',
    region: 'Europe',
  },
  {
    code: 'ro-RO',
    country: 'Romania',
    countryKh: 'រូម៉ានី',
    language: 'Romanian',
    nativeName: 'Română',
    flag: '🇷🇴',
    currency: 'RON',
    currencySymbol: 'lei',
    region: 'Europe',
  },
  {
    code: 'uk-UA',
    country: 'Ukraine',
    countryKh: 'អ៊ុយក្រែន',
    language: 'Ukrainian',
    nativeName: 'Українська',
    flag: '🇺🇦',
    currency: 'UAH',
    currencySymbol: '₴',
    region: 'Europe',
  },
  {
    code: 'hr-HR',
    country: 'Croatia',
    countryKh: 'ក្រូអាស៊ី',
    language: 'Croatian',
    nativeName: 'Hrvatski',
    flag: '🇭🇷',
    currency: 'EUR',
    currencySymbol: '€',
    region: 'Europe',
  },

  // North America
  {
    code: 'en-CA',
    country: 'Canada',
    countryKh: 'កាណាដា',
    language: 'English (Canada)',
    nativeName: 'English (Canada)',
    flag: '🇨🇦',
    currency: 'CAD',
    currencySymbol: 'C$',
    region: 'Americas',
  },
  {
    code: 'fr-CA',
    country: 'Canada (Français)',
    countryKh: 'កាណាដា (បារាំង)',
    language: 'French (Canada)',
    nativeName: 'Français (Canada)',
    flag: '🇨🇦',
    currency: 'CAD',
    currencySymbol: 'C$',
    region: 'Americas',
  },
  {
    code: 'es-MX',
    country: 'Mexico',
    countryKh: 'ម៉ិកស៊ិក',
    language: 'Spanish (Mexico)',
    nativeName: 'Español (México)',
    flag: '🇲🇽',
    currency: 'MXN',
    currencySymbol: '$',
    region: 'Americas',
  },

  // Central & South America
  {
    code: 'pt-BR',
    country: 'Brazil',
    countryKh: 'ប្រេស៊ីល',
    language: 'Portuguese',
    nativeName: 'Português (Brasil)',
    flag: '🇧🇷',
    currency: 'BRL',
    currencySymbol: 'R$',
    region: 'Americas',
  },
  {
    code: 'es-AR',
    country: 'Argentina',
    countryKh: 'អាហ្សង់ទីន',
    language: 'Spanish',
    nativeName: 'Español (Argentina)',
    flag: '🇦🇷',
    currency: 'ARS',
    currencySymbol: '$',
    region: 'Americas',
  },
  {
    code: 'es-CO',
    country: 'Colombia',
    countryKh: 'កូឡុំប៊ី',
    language: 'Spanish',
    nativeName: 'Español (Colombia)',
    flag: '🇨🇴',
    currency: 'COP',
    currencySymbol: '$',
    region: 'Americas',
  },
  {
    code: 'es-CL',
    country: 'Chile',
    countryKh: 'ឈីលី',
    language: 'Spanish',
    nativeName: 'Español (Chile)',
    flag: '🇨🇱',
    currency: 'CLP',
    currencySymbol: '$',
    region: 'Americas',
  },
  {
    code: 'es-PE',
    country: 'Peru',
    countryKh: 'ប៉េរូ',
    language: 'Spanish',
    nativeName: 'Español (Perú)',
    flag: '🇵🇪',
    currency: 'PEN',
    currencySymbol: 'S/',
    region: 'Americas',
  },
  {
    code: 'es-VE',
    country: 'Venezuela',
    countryKh: 'វេណេស៊ុយអេឡា',
    language: 'Spanish',
    nativeName: 'Español (Venezuela)',
    flag: '🇻🇪',
    currency: 'VES',
    currencySymbol: 'Bs.',
    region: 'Americas',
  },

  // Oceania
  {
    code: 'en-AU',
    country: 'Australia',
    countryKh: 'អូស្ត្រាលី',
    language: 'English (Australia)',
    nativeName: 'English (Australia)',
    flag: '🇦🇺',
    currency: 'AUD',
    currencySymbol: 'A$',
    region: 'Oceania',
  },
  {
    code: 'en-NZ',
    country: 'New Zealand',
    countryKh: 'នូវែលសេឡង់',
    language: 'English',
    nativeName: 'English & Māori',
    flag: '🇳🇿',
    currency: 'NZD',
    currencySymbol: 'NZ$',
    region: 'Oceania',
  },
  {
    code: 'en-FJ',
    country: 'Fiji',
    countryKh: 'ហ្វីជី',
    language: 'English & Fijian',
    nativeName: 'English (Fiji)',
    flag: '🇫🇯',
    currency: 'FJD',
    currencySymbol: 'FJ$',
    region: 'Oceania',
  },

  // Africa
  {
    code: 'en-ZA',
    country: 'South Africa',
    countryKh: 'អាហ្វ្រិកខាងត្បូង',
    language: 'English & Afrikaans',
    nativeName: 'English (South Africa)',
    flag: '🇿🇦',
    currency: 'ZAR',
    currencySymbol: 'R',
    region: 'Africa',
  },
  {
    code: 'ar-EG',
    country: 'Egypt',
    countryKh: 'អេហ្ស៊ីប',
    language: 'Arabic (Egypt)',
    nativeName: 'العربية (مصر)',
    flag: '🇪🇬',
    currency: 'EGP',
    currencySymbol: 'E£',
    region: 'Africa',
  },
  {
    code: 'en-NG',
    country: 'Nigeria',
    countryKh: 'នីហ្សេរីយ៉ា',
    language: 'English',
    nativeName: 'English (Nigeria)',
    flag: '🇳🇬',
    currency: 'NGN',
    currencySymbol: '₦',
    region: 'Africa',
  },
  {
    code: 'sw-KE',
    country: 'Kenya',
    countryKh: 'កេនយ៉ា',
    language: 'Swahili & English',
    nativeName: 'Kiswahili & English',
    flag: '🇰🇪',
    currency: 'KES',
    currencySymbol: 'KSh',
    region: 'Africa',
  },
  {
    code: 'ar-MA',
    country: 'Morocco',
    countryKh: 'ម៉ារ៉ុក',
    language: 'Arabic & French',
    nativeName: 'العربية & Français',
    flag: '🇲🇦',
    currency: 'MAD',
    currencySymbol: 'MAD',
    region: 'Africa',
  },
  {
    code: 'en-GH',
    country: 'Ghana',
    countryKh: 'ហ្គាណា',
    language: 'English',
    nativeName: 'English (Ghana)',
    flag: '🇬🇭',
    currency: 'GHS',
    currencySymbol: 'GH₵',
    region: 'Africa',
  },
  {
    code: 'am-ET',
    country: 'Ethiopia',
    countryKh: 'អេត្យូពី',
    language: 'Amharic',
    nativeName: 'አማርኛ',
    flag: '🇪🇹',
    currency: 'ETB',
    currencySymbol: 'Br',
    region: 'Africa',
  },
];

export const ADMIN_TRANSLATIONS: Record<string, Record<string, string>> = {
  zh: {
    'admin.dashboard': '仪表板',
    'admin.dishes': '菜品管理',
    'admin.categories': '分类管理',
    'admin.product': '商品管理',
    'admin.order': '订单管理',
    'admin.pos': '收银系统 (POS)',
    'admin.customer': '客户管理',
    'admin.analytics': '运营分析',
    'admin.station': '制作工位',
    'admin.role': '角色权限',
    'admin.report': '运营报表',
    'admin.setting': '系统设置',
    'admin.menu': '菜单',
    'admin.account': '账户',
    'admin.items': '项',
    'admin.search_placeholder': '搜索仪表板、菜品、订单或客户...',
    'admin.home': '首页',
    'admin.autosaved': '已自动保存',
    'admin.saved': '已保存！',
    'admin.history': '访问记录',
    'admin.clear_history': '清空',
    'admin.inspecting_order': '查看订单',
    'admin.sales_revenue': '销售与营业额',
    'admin.order_management': '订单全生命周期',
    'admin.product_inventory': '商品与库存',
    'admin.customer_insights': '客户画像洞察',
    'admin.total_revenue': '总营业额',
    'admin.total_dish_sales': '菜品总销售',
    'admin.active_orders': '待处理订单',
    'admin.kitchen_performance': '出餐准时率',
    'admin.total_customers': '客户总数',
    'admin.more_stations': '制作工位',
    'admin.collapse_sidebar': '收起侧边栏',
    'admin.expand_sidebar': '展开侧边栏',
    'admin.toggle_fullscreen': '全屏切换',
    'admin.restaurant_settings': '餐厅与终端设置',
    'admin.notifications': '实时通知',
    'admin.all_orders': '全部订单',
    'admin.pending': '待接单',
    'admin.preparing': '制作中',
    'admin.ready': '可取餐',
    'admin.completed': '已完成',
    'admin.cancelled': '已取消',
    'admin.add_dish': '添加新菜品',
    'admin.logout': '退出登录',
    'admin.available_dish': '在售菜品',
    'admin.total_order': '总订单数',
    'admin.total_sale': '销售总额',
    'admin.total_profit': '净利润',
  },
  km: {
    'admin.dashboard': 'ផ្ទាំងគ្រប់គ្រង',
    'admin.dishes': 'មុខម្ហូប',
    'admin.categories': 'ប្រភេទមុខម្ហូប',
    'admin.product': 'ផលិតផល',
    'admin.order': 'ការបញ្ជាទិញ',
    'admin.pos': 'ប្រព័ន្ធលក់ (POS)',
    'admin.customer': 'អតិថិជន',
    'admin.analytics': 'ការវិភាគទិន្នន័យ',
    'admin.station': 'ស្ថានីយផ្ទះបាយ',
    'admin.role': 'តួនាទី & សិទ្ធិ',
    'admin.role.owner': 'ម្ចាស់ហាង ឬប្រធានបច្ចេកវិទ្យា (CTO)',
    'admin.role.manager': 'អ្នកគ្រប់គ្រងប្រតិបត្តិការ & មុខម្ហូប',
    'admin.role.chef': 'ចុងភៅ និងបុគ្គលិកផ្ទះបាយ',
    'admin.role.dispatcher': 'អ្នកចាត់ចែង Order & ដឹកជញ្ជូន',
    'admin.role.warehouse': 'អ្នកគ្រប់គ្រងស្តុក & ឃ្លាំងកណ្តាល',
    'admin.role.customer': 'អតិថិជនកុម្ម៉ង់ម្ហូបខាងក្រៅ (មិនមែន Admin)',
    'admin.report': 'របាយការណ៍',
    'admin.setting': 'ការកំណត់',
    'admin.menu': 'បញ្ជីមុខម្ហូប',
    'admin.account': 'គណនី',
    'admin.items': 'មុខ',
    'admin.search_placeholder': 'ស្វែងរកផ្ទាំងគ្រប់គ្រង មុខម្ហូប ការបញ្ជាទិញ...',
    'admin.home': 'ទំព័រដើម',
    'admin.autosaved': 'បានរក្សាទុកស្វ័យប្រវត្តិ',
    'admin.saved': 'បានរក្សាទុក!',
    'admin.history': 'ប្រវត្តិ',
    'admin.clear_history': 'សម្អាត',
    'admin.inspecting_order': 'ពិនិត្យការបញ្ជាទិញ',
    'admin.sales_revenue': 'ការលក់ និងចំណូល',
    'admin.order_management': 'ការគ្រប់គ្រងការបញ្ជាទិញ',
    'admin.product_inventory': 'ផលិតផល និងស្តុក',
    'admin.customer_insights': 'ការយល់ដឹងពីអតិថិជន',
    'admin.total_revenue': 'ចំណូលសរុប',
    'admin.total_dish_sales': 'ការលក់មុខម្ហូបសរុប',
    'admin.active_orders': 'ការបញ្ជាទិញកំពុងដំណើរការ',
    'admin.kitchen_performance': 'ប្រសិទ្ធភាពផ្ទះបាយ',
    'admin.total_customers': 'អតិថិជនសរុប',
    'admin.more_stations': 'ស្ថានីយផ្ទះបាយ',
    'admin.collapse_sidebar': 'បង្រួមរបារចំហៀង',
    'admin.expand_sidebar': 'ពង្រីករបារចំហៀង',
    'admin.toggle_fullscreen': 'ពេញអេក្រង់',
    'admin.restaurant_settings': 'ការកំណត់ភោជនីយដ្ឋាន',
    'admin.notifications': 'ការជូនដំណឹងផ្ទាល់',
    'admin.all_orders': 'គ្រប់ការបញ្ជាទិញ',
    'admin.pending': 'រង់ចាំ',
    'admin.preparing': 'កំពុងចម្អិន',
    'admin.ready': 'រួចរាល់',
    'admin.completed': 'បានបញ្ចប់',
    'admin.cancelled': 'បានបោះបង់',
    'admin.add_dish': 'បន្ថែមមុខម្ហូបថ្មី',
    'admin.logout': 'ចាកចេញ',
    'admin.available_dish': 'មុខម្ហូបដែលមាន',
    'admin.total_order': 'ការបញ្ជាទិញសរុប',
    'admin.total_sale': 'ការលក់សរុប',
    'admin.total_profit': 'ប្រាក់ចំណេញសរុប',
    'admin.operations': 'ប្រតិបត្តិការ',
    'admin.management': 'ការគ្រប់គ្រង',
    'admin.kitchen': 'ផ្ទះបាយ',
    'admin.inventory': 'ស្តុកទំនិញ',
    'admin.executive_dashboard': 'ផ្ទាំងគ្រប់គ្រងប្រតិបត្តិការ',
    'admin.today': 'ថ្ងៃនេះ',
    'admin.this_week': 'សប្តាហ៍នេះ',
    'admin.this_month': 'ខែនេះ',
    'admin.this_year': 'ឆ្នាំនេះ',
    'admin.storefront': 'ហាងអនឡាញ',
    'admin.pos_menu': 'បញ្ជីមុខម្ហូប',
    'admin.current_order': 'ការបញ្ជាទិញបច្ចុប្បន្ន',
    'admin.dine_in': 'ញ៉ាំក្នុងហាង',
    'admin.take_away': 'ខ្ចប់ទៅផ្ទះ',
    'admin.delivery': 'ដឹកជញ្ជូន',
    'admin.subtotal': 'សរុបរង',
    'admin.grand_total': 'សរុបរួម',
    'admin.charge_print': 'គិតលុយ & បោះពុម្ពវិក្កយបត្រ',
  },
  ja: {
    'admin.dashboard': 'ダッシュボード',
    'admin.dishes': '料理管理',
    'admin.order': '注文管理',
    'admin.pos': 'レジ・POS端末',
    'admin.customer': '顧客管理',
    'admin.analytics': '売上分析',
    'admin.station': '調理ステーション',
    'admin.role': '権限ロール',
    'admin.report': '運営レポート',
    'admin.setting': 'システム設定',
    'admin.menu': 'メニュー',
    'admin.account': 'アカウント',
    'admin.items': '品目',
    'admin.search_placeholder': '料理、注文、顧客を検索...',
    'admin.home': 'ホーム',
    'admin.autosaved': '自動保存済み',
    'admin.saved': '保存完了！',
    'admin.history': '閲覧履歴',
    'admin.clear_history': 'クリア',
    'admin.inspecting_order': '注文詳細',
    'admin.sales_revenue': '売上収益',
    'admin.order_management': '注文管理',
    'admin.product_inventory': '商品・在庫',
    'admin.customer_insights': '顧客インサイト',
    'admin.total_revenue': '総売上高',
    'admin.total_dish_sales': '総料理販売数',
    'admin.active_orders': '進行中の注文',
    'admin.kitchen_performance': '厨房効率',
    'admin.total_customers': '総顧客数',
    'admin.more_stations': '調理ステーション',
    'admin.collapse_sidebar': 'サイドバーを閉じる',
    'admin.expand_sidebar': 'サイドバーを開く',
    'admin.toggle_fullscreen': '全画面表示',
    'admin.restaurant_settings': '店舗設定',
    'admin.notifications': 'リアルタイム通知',
    'admin.all_orders': 'すべての注文',
    'admin.pending': '保留中',
    'admin.preparing': '調理中',
    'admin.ready': '受け取り可',
    'admin.completed': '完了',
    'admin.cancelled': 'キャンセル',
    'admin.add_dish': '新しい料理を追加',
    'admin.logout': 'ログアウト',
    'admin.available_dish': '販売中の料理',
    'admin.total_order': '総注文数',
    'admin.total_sale': '総売上',
    'admin.total_profit': '総利益',
  },
  ko: {
    'admin.dashboard': '대시보드',
    'admin.dishes': '메뉴 관리',
    'admin.order': '주문 관리',
    'admin.pos': '포스 (POS)',
    'admin.customer': '고객 관리',
    'admin.analytics': '매출 분석',
    'admin.station': '주방 스테이션',
    'admin.role': '권한 관리',
    'admin.report': '운영 보고서',
    'admin.setting': '시스템 설정',
    'admin.menu': '메뉴',
    'admin.account': '계정',
    'admin.items': '개 항목',
    'admin.search_placeholder': '메뉴, 주문, 고객 검색...',
    'admin.home': '홈',
    'admin.autosaved': '자동 저장됨',
    'admin.saved': '저장 완료!',
    'admin.history': '방문 기록',
    'admin.clear_history': '삭제',
    'admin.inspecting_order': '주문 확인',
    'admin.sales_revenue': '매출 및 수익',
    'admin.order_management': '주문 관리',
    'admin.product_inventory': '상품 및 재고',
    'admin.customer_insights': '고객 통계',
    'admin.total_revenue': '총 매출',
    'admin.total_dish_sales': '총 판매량',
    'admin.active_orders': '처리 중 주문',
    'admin.kitchen_performance': '주방 효율',
    'admin.total_customers': '총 고객수',
    'admin.more_stations': '주방 스테이션',
    'admin.collapse_sidebar': '사이드바 접기',
    'admin.expand_sidebar': '사이드바 펼치기',
    'admin.toggle_fullscreen': '전체 화면',
    'admin.restaurant_settings': '매장 설정',
    'admin.notifications': '실시간 알림',
    'admin.all_orders': '전체 주문',
    'admin.pending': '대기중',
    'admin.preparing': '조리중',
    'admin.ready': '준비완료',
    'admin.completed': '완료',
    'admin.cancelled': '취소됨',
    'admin.add_dish': '새 메뉴 추가',
    'admin.logout': '로그아웃',
    'admin.available_dish': '판매 가능 메뉴',
    'admin.total_order': '총 주문수',
    'admin.total_sale': '총 매출',
    'admin.total_profit': '총 순이익',
  },
  th: {
    'admin.dashboard': 'แดชบอร์ด',
    'admin.dishes': 'เมนูอาหาร',
    'admin.order': 'รายการสั่งซื้อ',
    'admin.pos': 'ระบบหน้าร้าน (POS)',
    'admin.customer': 'ข้อมูลลูกค้า',
    'admin.analytics': 'วิเคราะห์ข้อมูล',
    'admin.station': 'สถานีครัว',
    'admin.role': 'สิทธิ์ผู้ใช้',
    'admin.report': 'รายงานสรุป',
    'admin.setting': 'ตั้งค่าระบบ',
    'admin.menu': 'เมนูหลัก',
    'admin.account': 'บัญชีผู้ใช้',
    'admin.items': 'รายการ',
    'admin.search_placeholder': 'ค้นหาเมนู, คำสั่งซื้อ หรือลูกค้า...',
    'admin.home': 'หน้าแรก',
    'admin.autosaved': 'บันทึกอัตโนมัติ',
    'admin.saved': 'บันทึกแล้ว!',
    'admin.history': 'ประวัติการเข้าชม',
    'admin.clear_history': 'ล้างประวัติ',
    'admin.inspecting_order': 'ตรวจสอบคำสั่งซื้อ',
    'admin.sales_revenue': 'ยอดขายและรายได้',
    'admin.order_management': 'การจัดการคำสั่งซื้อ',
    'admin.product_inventory': 'สินค้าและสต็อก',
    'admin.customer_insights': 'ข้อมูลลูกค้า',
    'admin.total_revenue': 'ยอดขายรวม',
    'admin.total_dish_sales': 'ยอดขายเมนูรวม',
    'admin.active_orders': 'คำสั่งซื้อที่ดำเนินการอยู่',
    'admin.kitchen_performance': 'ประสิทธิภาพครัว',
    'admin.total_customers': 'ลูกค้าทั้งหมด',
    'admin.more_stations': 'สถานีครัว',
    'admin.collapse_sidebar': 'ย่อแถบข้าง',
    'admin.expand_sidebar': 'ขยายแถบข้าง',
    'admin.toggle_fullscreen': 'เต็มหน้าจอ',
    'admin.restaurant_settings': 'ตั้งค่าร้านอาหาร',
    'admin.notifications': 'การแจ้งเตือนสด',
    'admin.all_orders': 'คำสั่งซื้อทั้งหมด',
    'admin.pending': 'รอดำเนินการ',
    'admin.preparing': 'กำลังเตรียม',
    'admin.ready': 'พร้อมเสิร์ฟ',
    'admin.completed': 'เสร็จสิ้น',
    'admin.cancelled': 'ยกเลิกแล้ว',
    'admin.add_dish': 'เพิ่มเมนูใหม่',
    'admin.logout': 'ออกจากระบบ',
  },
  vi: {
    'admin.dashboard': 'Bảng điều khiển',
    'admin.dishes': 'Quản lý món ăn',
    'admin.order': 'Đơn hàng',
    'admin.pos': 'Bán hàng (POS)',
    'admin.customer': 'Khách hàng',
    'admin.analytics': 'Phân tích số liệu',
    'admin.station': 'Trạm bếp',
    'admin.role': 'Phân quyền',
    'admin.report': 'Báo cáo',
    'admin.setting': 'Cài đặt',
    'admin.menu': 'THỰC ĐƠN',
    'admin.account': 'TÀI KHOẢN',
    'admin.items': 'món',
    'admin.search_placeholder': 'Tìm kiếm món ăn, đơn hàng, khách hàng...',
    'admin.home': 'Trang chủ',
    'admin.autosaved': 'Đã tự động lưu',
    'admin.saved': 'Đã lưu!',
    'admin.history': 'Lịch sử xem',
    'admin.clear_history': 'Xóa',
    'admin.inspecting_order': 'Kiểm tra đơn hàng',
    'admin.sales_revenue': 'Doanh số & Doanh thu',
    'admin.order_management': 'Quản lý đơn hàng',
    'admin.product_inventory': 'Sản phẩm & Kho',
    'admin.customer_insights': 'Thông tin khách hàng',
    'admin.total_revenue': 'Tổng doanh thu',
    'admin.total_dish_sales': 'Tổng món đã bán',
    'admin.active_orders': 'Đơn đang xử lý',
    'admin.kitchen_performance': 'Hiệu suất bếp',
    'admin.total_customers': 'Tổng khách hàng',
    'admin.more_stations': 'Trạm bếp',
    'admin.collapse_sidebar': 'Thu gọn thanh bên',
    'admin.expand_sidebar': 'Mở rộng thanh bên',
    'admin.toggle_fullscreen': 'Toàn màn hình',
    'admin.restaurant_settings': 'Cài đặt nhà hàng',
    'admin.notifications': 'Thông báo trực tiếp',
    'admin.all_orders': 'Tất cả đơn hàng',
    'admin.pending': 'Chờ xác nhận',
    'admin.preparing': 'Đang chuẩn bị',
    'admin.ready': 'Sẵn sàng',
    'admin.completed': 'Hoàn thành',
    'admin.cancelled': 'Đã hủy',
    'admin.add_dish': 'Thêm món mới',
    'admin.logout': 'Đăng xuất',
  },
  fr: {
    'admin.dashboard': 'Tableau de bord',
    'admin.dishes': 'Plats',
    'admin.order': 'Commandes',
    'admin.pos': 'Point de Vente (POS)',
    'admin.customer': 'Clients',
    'admin.analytics': 'Analytique',
    'admin.station': 'Postes Cuisine',
    'admin.role': 'Rôles & Permissions',
    'admin.report': 'Rapports',
    'admin.setting': 'Paramètres',
    'admin.menu': 'MENU',
    'admin.account': 'COMPTE',
    'admin.items': 'articles',
    'admin.search_placeholder': 'Rechercher plats, commandes, clients...',
    'admin.home': 'Accueil',
    'admin.autosaved': 'Enregistré automatiquement',
    'admin.saved': 'Enregistré !',
    'admin.history': 'Historique',
    'admin.clear_history': 'Effacer',
    'admin.inspecting_order': 'Commande inspectée',
    'admin.sales_revenue': 'Ventes & Revenus',
    'admin.order_management': 'Gestion des commandes',
    'admin.product_inventory': 'Produits & Inventaire',
    'admin.customer_insights': 'Aperçu clients',
    'admin.total_revenue': 'Chiffre d’affaires',
    'admin.total_dish_sales': 'Plats vendus',
    'admin.active_orders': 'Commandes actives',
    'admin.kitchen_performance': 'Performance cuisine',
    'admin.total_customers': 'Total clients',
    'admin.more_stations': 'Postes cuisine',
    'admin.collapse_sidebar': 'Réduire le menu',
    'admin.expand_sidebar': 'Agrandir le menu',
    'admin.toggle_fullscreen': 'Plein écran',
    'admin.restaurant_settings': 'Paramètres restaurant',
    'admin.notifications': 'Notifications en direct',
    'admin.all_orders': 'Toutes les commandes',
    'admin.pending': 'En attente',
    'admin.preparing': 'En préparation',
    'admin.ready': 'Prêt',
    'admin.completed': 'Terminé',
    'admin.cancelled': 'Annulé',
    'admin.add_dish': 'Ajouter un plat',
    'admin.logout': 'Déconnexion',
  },
  es: {
    'admin.dashboard': 'Panel de Control',
    'admin.dishes': 'Platillos',
    'admin.order': 'Pedidos',
    'admin.pos': 'Punto de Venta (POS)',
    'admin.customer': 'Clientes',
    'admin.analytics': 'Analíticas',
    'admin.station': 'Estaciones de Cocina',
    'admin.role': 'Roles y Permisos',
    'admin.report': 'Reportes',
    'admin.setting': 'Configuración',
    'admin.menu': 'MENÚ',
    'admin.account': 'CUENTA',
    'admin.items': 'artículos',
    'admin.search_placeholder': 'Buscar platillos, pedidos, clientes...',
    'admin.home': 'Inicio',
    'admin.autosaved': 'Autoguardado',
    'admin.saved': '¡Guardado!',
    'admin.history': 'Historial',
    'admin.clear_history': 'Limpiar',
    'admin.inspecting_order': 'Inspeccionando pedido',
    'admin.sales_revenue': 'Ventas e Ingresos',
    'admin.order_management': 'Gestión de pedidos',
    'admin.product_inventory': 'Productos e Inventario',
    'admin.customer_insights': 'Perspectiva clientes',
    'admin.total_revenue': 'Ingresos Totales',
    'admin.total_dish_sales': 'Platillos Vendidos',
    'admin.active_orders': 'Pedidos Activos',
    'admin.kitchen_performance': 'Rendimiento Cocina',
    'admin.total_customers': 'Clientes Totales',
    'admin.more_stations': 'Estaciones de Cocina',
    'admin.collapse_sidebar': 'Contraer barra lateral',
    'admin.expand_sidebar': 'Expandir barra lateral',
    'admin.toggle_fullscreen': 'Pantalla completa',
    'admin.restaurant_settings': 'Ajustes del restaurante',
    'admin.notifications': 'Notificaciones en vivo',
    'admin.all_orders': 'Todos los pedidos',
    'admin.pending': 'Pendiente',
    'admin.preparing': 'Preparando',
    'admin.ready': 'Listo',
    'admin.completed': 'Completado',
    'admin.cancelled': 'Cancelado',
    'admin.add_dish': 'Nuevo platillo',
    'admin.logout': 'Cerrar sesión',
  },
  en: {
    'admin.dashboard': 'Dashboard',
    'admin.dishes': 'Dishes',
    'admin.categories': 'Categories',
    'admin.product': 'Product',
    'admin.order': 'Order',
    'admin.pos': 'Point of Sale',
    'admin.customer': 'Customer',
    'admin.analytics': 'Analytics',
    'admin.station': 'Station',
    'admin.role': 'Roles & Permissions',
    'admin.role.owner': 'Owner / Super Admin (CTO)',
    'admin.role.manager': 'Operations & Menu Manager',
    'admin.role.chef': 'Kitchen Staff / Chef',
    'admin.role.dispatcher': 'Delivery Dispatcher & Rider',
    'admin.role.warehouse': 'Inventory & Warehouse Controller',
    'admin.role.customer': 'Customer / Storefront Client (External)',
    'admin.report': 'Report',
    'admin.setting': 'Setting',
    'admin.menu': 'MENU',
    'admin.account': 'ACCOUNT',
    'admin.items': 'items',
    'admin.search_placeholder': 'Search dashboard, dishes, orders, or customers...',
    'admin.home': 'Home',
    'admin.autosaved': 'Auto-saved',
    'admin.saved': 'Saved!',
    'admin.history': 'History',
    'admin.clear_history': 'Clear',
    'admin.inspecting_order': 'Inspecting Order',
    'admin.sales_revenue': 'Sales & Revenue',
    'admin.order_management': 'Order Management',
    'admin.product_inventory': 'Product & Inventory',
    'admin.customer_insights': 'Customer Insights',
    'admin.total_revenue': 'Total Revenue',
    'admin.total_dish_sales': 'Total Dish Sales',
    'admin.active_orders': 'Active Orders',
    'admin.kitchen_performance': 'Kitchen Performance',
    'admin.total_customers': 'Total Customers',
    'admin.more_stations': 'Kitchen Stations',
    'admin.collapse_sidebar': 'Collapse Sidebar',
    'admin.expand_sidebar': 'Expand Sidebar',
    'admin.toggle_fullscreen': 'Toggle Fullscreen',
    'admin.restaurant_settings': 'Restaurant & Terminal Settings',
    'admin.notifications': 'Real-time Notifications',
    'admin.all_orders': 'All Orders',
    'admin.pending': 'Pending',
    'admin.preparing': 'Preparing',
    'admin.ready': 'Ready',
    'admin.completed': 'Completed',
    'admin.cancelled': 'Cancelled',
    'admin.add_dish': 'Add New Dish',
    'admin.logout': 'Log Out',
    'admin.available_dish': 'Available Dish',
    'admin.total_order': 'Total Order',
    'admin.total_sale': 'Total Sale',
    'admin.total_profit': 'Total Profit',
    'admin.operations': 'OPERATIONS',
    'admin.management': 'MANAGEMENT',
    'admin.kitchen': 'Kitchen',
    'admin.inventory': 'Inventory',
    'admin.executive_dashboard': 'Executive Operations Dashboard',
    'admin.today': 'Today',
    'admin.this_week': 'This Week',
    'admin.this_month': 'This Month',
    'admin.this_year': 'This Year',
    'admin.storefront': 'Storefront',
    'admin.pos_menu': 'Menu',
    'admin.current_order': 'Current Order',
    'admin.dine_in': 'Dine in',
    'admin.take_away': 'Take Away',
    'admin.delivery': 'Delivery',
    'admin.subtotal': 'Subtotal',
    'admin.grand_total': 'Grand Total',
    'admin.charge_print': 'Charge & Print Ticket',
  },
};

interface LanguageContextType {
  // Default Website EN/KH translation API
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (path: string, fallback?: string) => string;
  getCategoryLabel: (id: string, defaultLabel?: string) => string;
  getFoodTranslation: (
    name: string,
    defaultDesc?: string,
    defaultCategory?: string,
    defaultTag?: string
  ) => {
    name: string;
    description: string;
    category: string;
    tag: string;
  };
  translateBadge: (badge?: string) => string;
  isKhmer: boolean;
  isEnglish: boolean;
  // Admin multi-country selector API
  selectedCountry: CountryLanguage;
  setCountryLanguage: (code: string) => void;
  allCountries: CountryLanguage[];
}

const BADGE_MAP: Record<string, { en: string; kh: string }> = {
  popular: { en: 'Popular', kh: 'ពេញនិយម' },
  "chef's pick": { en: "Chef's Pick", kh: 'ចុងភៅណែនាំ' },
  "chef's choice": { en: "Chef's Choice", kh: 'ចុងភៅជ្រើសរើស' },
  trending: { en: 'Trending', kh: 'ពេញនិយមខ្លាំង' },
  'best seller': { en: 'Best Seller', kh: 'លក់ដាច់បំផុត' },
  'hot deal': { en: 'Hot Deal', kh: 'ការផ្តល់ជូនក្តៅគគុក' },
  'selling fast': { en: 'Selling Fast', kh: 'លក់ដាច់លឿន' },
  'flash deal': { en: 'Flash Deal', kh: 'ការលក់ពិសេស' },
  new: { en: 'NEW', kh: 'ថ្មី' },
  'new arrival': { en: 'New Arrival', kh: 'មកដល់ថ្មី' },
  organic: { en: 'Organic', kh: 'សរីរាង្គ' },
  'fresh today': { en: 'Fresh Today', kh: 'ស្រស់ៗថ្ងៃនេះ' },
  'super deal': { en: 'Super Deal', kh: 'ការផ្តល់ជូនអស្ចារ្យ' },
  '50% off': { en: '50% OFF', kh: 'បញ្ចុះ 50%' },
  '46% off': { en: '46% OFF', kh: 'បញ្ចុះ 46%' },
  '47% off': { en: '47% OFF', kh: 'បញ្ចុះ 47%' },
  '45% off': { en: '45% OFF', kh: 'បញ្ចុះ 45%' },
};

const LANGUAGE_STORAGE_KEY = 'app_language';

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const DEFAULT_COUNTRY =
  COUNTRY_LANGUAGES.find((c) => c.code === 'en-US') || COUNTRY_LANGUAGES[1];

const LANG_STORAGE_KEY = 'tastybyte_country_lang';
const LANG_CHANGE_EVENT = 'tastybyte-lang-change';

function subscribeLang(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener('storage', callback);
  window.addEventListener(LANG_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(LANG_CHANGE_EVENT, callback);
  };
}

function getLangSnapshot(): string {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (!saved) {
      const appLang = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      return appLang === 'kh' ? 'km-KH' : DEFAULT_COUNTRY.code;
    }
    return saved;
  } catch {
    return DEFAULT_COUNTRY.code;
  }
}

function getLangServerSnapshot(): string {
  return DEFAULT_COUNTRY.code;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  const activeCode = useSyncExternalStore(
    subscribeLang,
    getLangSnapshot,
    getLangServerSnapshot
  );

  const selectedCountry =
    COUNTRY_LANGUAGES.find((c) => c.code === activeCode) || DEFAULT_COUNTRY;

  // Load default website/admin language (en/kh) from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      const savedCountry = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'kh' || saved === 'en') {
        setLanguageState(saved);
      } else if (savedCountry && savedCountry.toLowerCase().startsWith('km')) {
        setLanguageState('kh');
      }
    } catch {
      // ignore
    }
  }, []);

  // Listen to storage events from other tabs or windows for app_language
  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === LANGUAGE_STORAGE_KEY && (e.newValue === 'kh' || e.newValue === 'en')) {
        setLanguageState(e.newValue);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // Sync HTML lang and data attributes when language or country changes
  useEffect(() => {
    if (typeof document !== 'undefined') {
      const langPrefix =
        language === 'kh'
          ? 'kh'
          : selectedCountry.code.split('-')[0].toLowerCase();
      document.documentElement.lang = langPrefix;
      document.documentElement.setAttribute('data-country-code', selectedCountry.code);
    }
  }, [language, selectedCountry]);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    const syncedCountryCode = lang === 'kh' ? 'km-KH' : 'en-US';
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
      localStorage.setItem(LANG_STORAGE_KEY, syncedCountryCode);
      if (typeof document !== 'undefined') {
        document.documentElement.lang = lang;
        document.documentElement.setAttribute('data-country-code', syncedCountryCode);
      }
      window.dispatchEvent(new Event('languagechange'));
      window.dispatchEvent(new Event(LANG_CHANGE_EVENT));
    } catch {
      // ignore
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'en' ? 'kh' : 'en');
  }, [language, setLanguage]);

  const setCountryLanguage = useCallback((code: string) => {
    const found = COUNTRY_LANGUAGES.find((c) => c.code === code);
    if (found) {
      try {
        localStorage.setItem(LANG_STORAGE_KEY, code);
        if (code.toLowerCase().startsWith('km')) {
          setLanguageState('kh');
          localStorage.setItem(LANGUAGE_STORAGE_KEY, 'kh');
        } else if (code.toLowerCase().startsWith('en')) {
          setLanguageState('en');
          localStorage.setItem(LANGUAGE_STORAGE_KEY, 'en');
        }
      } catch {
        // ignore
      }
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event(LANG_CHANGE_EVENT));
        window.dispatchEvent(new Event('languagechange'));
      }
    }
  }, []);

  const t = useCallback(
    (path: string, fallback?: string): string => {
      // 1. If Khmer is active (via EN/KH switch or km-KH country), check Khmer admin dictionary first
      if (language === 'kh' || selectedCountry.code.toLowerCase().startsWith('km')) {
        const kmAdmin = ADMIN_TRANSLATIONS['km']?.[path];
        if (kmAdmin) return kmAdmin;
      }

      // 2. If a non-default country is selected (e.g. Admin multi-language), check ADMIN_TRANSLATIONS first
      if (selectedCountry.code !== DEFAULT_COUNTRY.code) {
        const exact = ADMIN_TRANSLATIONS[selectedCountry.code]?.[path];
        if (exact) return exact;

        const prefix = selectedCountry.code.split('-')[0].toLowerCase();
        const byPrefix = ADMIN_TRANSLATIONS[prefix]?.[path];
        if (byPrefix) return byPrefix;
      }

      // 3. Check nested dot-notation in Default Website EN/KH translations
      const parts = path.split('.');
      let current: unknown = WEBSITE_TRANSLATIONS;
      let foundNested = true;
      for (const part of parts) {
        if (current && typeof current === 'object' && part in (current as Record<string, unknown>)) {
          current = (current as Record<string, unknown>)[part];
        } else {
          foundNested = false;
          break;
        }
      }
      if (foundNested && current && typeof current === 'object' && language in (current as Record<string, unknown>)) {
        return (current as Record<string, string>)[language];
      }

      // 4. Check flat Admin dictionary (selected country -> prefix -> English)
      const exactAdmin = ADMIN_TRANSLATIONS[selectedCountry.code]?.[path];
      if (exactAdmin) return exactAdmin;
      const prefixAdmin = ADMIN_TRANSLATIONS[selectedCountry.code.split('-')[0].toLowerCase()]?.[path];
      if (prefixAdmin) return prefixAdmin;
      const fallbackAdmin = ADMIN_TRANSLATIONS['en']?.[path];
      if (fallbackAdmin) return fallbackAdmin;

      return fallback ?? (parts.length > 1 ? parts[parts.length - 1] : path);
    },
    [language, selectedCountry]
  );

  const getCategoryLabel = useCallback(
    (id: string, defaultLabel?: string): string => {
      const cleanId = id.toLowerCase().trim();
      const catTranslations = (
        WEBSITE_TRANSLATIONS.categories as Record<string, { en: string; kh: string }>
      )[cleanId];
      if (catTranslations && catTranslations[language]) {
        return catTranslations[language];
      }
      return defaultLabel || id;
    },
    [language]
  );

  const translateBadge = useCallback(
    (badge?: string): string => {
      if (!badge) return '';
      if (language === 'en') return badge;
      const clean = badge.trim().toLowerCase();
      if (BADGE_MAP[clean]) {
        return BADGE_MAP[clean][language] || badge;
      }
      return badge;
    },
    [language]
  );

  const getFoodTranslation = useCallback(
    (name: string, defaultDesc = '', defaultCategory = '', defaultTag = '') => {
      if (language === 'en') {
        return {
          name,
          description: defaultDesc,
          category: defaultCategory,
          tag: defaultTag,
        };
      }
      const entry = FOOD_TRANSLATIONS[name];
      if (entry) {
        return {
          name: entry.name || name,
          description: entry.description || defaultDesc,
          category: entry.category || getCategoryLabel(defaultCategory, defaultCategory),
          tag: entry.tag ? translateBadge(entry.tag) : translateBadge(defaultTag),
        };
      }
      return {
        name,
        description: defaultDesc,
        category: getCategoryLabel(defaultCategory, defaultCategory),
        tag: translateBadge(defaultTag),
      };
    },
    [language, getCategoryLabel, translateBadge]
  );

  const value = useMemo<LanguageContextType>(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      t,
      getCategoryLabel,
      getFoodTranslation,
      translateBadge,
      isKhmer: language === 'kh',
      isEnglish: language === 'en',
      selectedCountry,
      setCountryLanguage,
      allCountries: COUNTRY_LANGUAGES,
    }),
    [
      language,
      setLanguage,
      toggleLanguage,
      t,
      getCategoryLabel,
      getFoodTranslation,
      translateBadge,
      selectedCountry,
      setCountryLanguage,
    ]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext);
  if (!context) {
    return {
      language: 'en',
      setLanguage: () => {},
      toggleLanguage: () => {},
      t: (path: string, fallback?: string) => fallback ?? path,
      getCategoryLabel: (id: string, defaultLabel?: string) => defaultLabel || id,
      getFoodTranslation: (name: string, defaultDesc = '', defaultCategory = '', defaultTag = '') => ({
        name,
        description: defaultDesc,
        category: defaultCategory,
        tag: defaultTag,
      }),
      translateBadge: (badge?: string) => badge || '',
      isKhmer: false,
      isEnglish: true,
      selectedCountry: DEFAULT_COUNTRY,
      setCountryLanguage: () => {},
      allCountries: COUNTRY_LANGUAGES,
    };
  }
  return context;
}
