export type PeriodKey =
  | "today"
  | "week"
  | "month"
  | "quarter"
  | "year"
  | "shift"
  | "weekend"
  | "custom";

export interface TransactionRow {
  txId: string;
  date: string;
  customer: string;
  channel: string;
  channelColor: "emerald" | "blue" | "purple";
  payment: string;
  paymentIcon: "card" | "qr" | "cash";
  gross: string;
  tax: string;
  discount: string;
  net: string;
  status: "Settled" | "Refunded" | "Pending";
}

export interface OrderAuditRow {
  orderId: string;
  date: string;
  customer: string;
  channel: string;
  items: string;
  prepTime: string;
  prepColor: "emerald" | "blue" | "amber";
  station: string;
  status: string;
  statusColor: "emerald" | "purple" | "amber" | "red";
}

export interface IngredientRow {
  name: string;
  category: string;
  currentStock: string;
  minThreshold: string;
  status: "Critical Low" | "Low Stock" | "In Stock";
  estimatedCost: string;
}

export interface TopDinerRow {
  name: string;
  email: string;
  tier: "Platinum VIP" | "Gold Member" | "Silver Member";
  orders: number;
  spend: string;
  favoriteDish: string;
  rewardLabel: string;
  toastMsg: string;
}

export interface PeriodReportData {
  periodLabel: string;
  badges: {
    sales: string;
    orders: string;
    inventory: string;
    customers: string;
  };
  sales: {
    gross: string;
    grossGrowth: string;
    grossSub: string;
    netProfit: string;
    netMargin: string;
    aov: string;
    aovGrowth: string;
    tax: string;
    cogs: {
      raw: string;
      rawPct: string;
      spoilage: string;
      spoilagePct: string;
      packaging: string;
      packagingPct: string;
      commissions: string;
      commissionsPct: string;
      utilities: string;
      utilitiesPct: string;
    };
    reconciledText: string;
    payments: {
      khqr: { amount: string; pct: number };
      cards: { amount: string; pct: number };
      cash: { amount: string; pct: number };
      wallets: { amount: string; pct: number };
    };
    ordersNormalized: string;
    channels: {
      dineIn: { amount: string; pct: number; net: string };
      takeaway: { amount: string; pct: number; fee: string; net: string };
      deliveryTotal: { amount: string; pct: number };
      inHouse: { amount: string; fee: string; net: string };
      grab: { amount: string; fee: string; net: string };
      foodpanda: { amount: string; fee: string; net: string };
    };
    peakHours: { label: string; amount: string; highlight?: boolean }[];
    transactions: TransactionRow[];
  };
  orders: {
    totalOrders: string;
    growth: string;
    fulfillmentRate: string;
    deliveredCount: string;
    cancelledCount: string;
    avgPrepTime: string;
    turnover: string;
    turnoverTurns: string;
    stations: {
      name: string;
      completed: number;
      time: string;
      onTimeRate: string;
      tone: "emerald" | "amber";
    }[];
    cancellations: {
      reason: string;
      count: number;
      pct: number;
      barColor: string;
    }[];
    auditTrail: OrderAuditRow[];
  };
  inventory: {
    activeDishes: string;
    categories: string;
    stockAssetValue: string;
    lowStockCount: number;
    wastageRate: string;
    wastageDelta: string;
    ingredients: IngredientRow[];
  };
  customers: {
    totalDiners: string;
    growth: string;
    repeatRate: string;
    clv: string;
    csat: string;
    reviewsCount: string;
    sentiment: { taste: string; staff: string; speed: string; packaging: string };
    topDiners: TopDinerRow[];
  };
}

const DATA_BY_PERIOD: Record<Exclude<PeriodKey, "custom">, PeriodReportData> = {
  today: {
    periodLabel: "Today (Nov 12, 2026)",
    badges: {
      sales: "$1,428.50 Today",
      orders: "44 Orders Today",
      inventory: "2 Low Stock",
      customers: "44 Diners Today",
    },
    sales: {
      gross: "$1,428.50",
      grossGrowth: "+8.4%",
      grossSub: "vs daily target ($1,320)",
      netProfit: "$1,012.00",
      netMargin: "70.8% Net Margin",
      aov: "$32.46",
      aovGrowth: "+$1.80",
      tax: "$142.85",
      cogs: {
        raw: "-$314.00",
        rawPct: "22.0%",
        spoilage: "-$18.50",
        spoilagePct: "1.3%",
        packaging: "-$42.00",
        packagingPct: "2.9%",
        commissions: "-$40.00",
        commissionsPct: "2.8%",
        utilities: "-$2.00",
        utilitiesPct: "0.1%",
      },
      reconciledText: "100% Reconciled (0 Flags)",
      payments: {
        khqr: { amount: "$585.00", pct: 41 },
        cards: { amount: "$514.00", pct: 36 },
        cash: { amount: "$258.00", pct: 18 },
        wallets: { amount: "$71.50", pct: 5 },
      },
      ordersNormalized: "44 Orders Normalized",
      channels: {
        dineIn: { amount: "$785.00", pct: 55, net: "$785.00" },
        takeaway: { amount: "$372.00", pct: 26, fee: "-$4.46", net: "$367.54" },
        deliveryTotal: { amount: "$271.50", pct: 19 },
        inHouse: { amount: "$140.00", fee: "-$14.00", net: "$126.00" },
        grab: { amount: "$82.50", fee: "-$20.63", net: "$61.87" },
        foodpanda: { amount: "$49.00", fee: "-$10.78", net: "$38.22" },
      },
      peakHours: [
        { label: "Lunch Rush (11:30 AM – 2:00 PM)", amount: "$542.50" },
        { label: "Afternoon Lull (2:00 PM – 5:30 PM)", amount: "$118.00" },
        { label: "★ Prime Dinner Rush (6:00 PM – 9:30 PM)", amount: "$628.00", highlight: true },
        { label: "Late Night (9:30 PM – 11:00 PM)", amount: "$140.00" },
      ],
      transactions: [
        {
          txId: "#TX-9104",
          date: "Today, 14:15",
          customer: "Sarah Connor (VIP)",
          channel: "Table 4 (Dine-In)",
          channelColor: "emerald",
          payment: "Visa Card",
          paymentIcon: "card",
          gross: "$78.50",
          tax: "$7.85",
          discount: "$0.00",
          net: "$86.35",
          status: "Settled",
        },
        {
          txId: "#TX-9103",
          date: "Today, 13:42",
          customer: "Alex Vance",
          channel: "Takeaway Counter",
          channelColor: "blue",
          payment: "ABA KHQR",
          paymentIcon: "qr",
          gross: "$42.00",
          tax: "$4.20",
          discount: "-$5.00",
          net: "$41.20",
          status: "Settled",
        },
        {
          txId: "#TX-9102",
          date: "Today, 13:05",
          customer: "David Kim",
          channel: "Delivery Storefront",
          channelColor: "purple",
          payment: "Mastercard",
          paymentIcon: "card",
          gross: "$64.00",
          tax: "$6.40",
          discount: "$0.00",
          net: "$70.40",
          status: "Settled",
        },
        {
          txId: "#TX-9101",
          date: "Today, 12:20",
          customer: "Sophea Pich",
          channel: "Table 2 (Dine-In)",
          channelColor: "emerald",
          payment: "Cash USD",
          paymentIcon: "cash",
          gross: "$38.50",
          tax: "$3.85",
          discount: "$0.00",
          net: "$42.35",
          status: "Settled",
        },
        {
          txId: "#TX-9100",
          date: "Today, 11:45",
          customer: "Michael Chang (VIP)",
          channel: "Table 8 (VIP Hall)",
          channelColor: "emerald",
          payment: "ABA KHQR",
          paymentIcon: "qr",
          gross: "$124.00",
          tax: "$12.40",
          discount: "-$10.00",
          net: "$126.40",
          status: "Settled",
        },
      ],
    },
    orders: {
      totalOrders: "44 Orders",
      growth: "+10.0% volume",
      fulfillmentRate: "100.0%",
      deliveredCount: "44 Delivered",
      cancelledCount: "0 Cancelled",
      avgPrepTime: "12.8 min",
      turnover: "38.5 min",
      turnoverTurns: "3.1 turns/table",
      stations: [
        { name: "Station A: Grill & Burgers", completed: 18, time: "10.5 min", onTimeRate: "100.0% on-time", tone: "emerald" },
        { name: "Station B: Woodfire Pizza", completed: 14, time: "14.2 min", onTimeRate: "100.0% on-time", tone: "emerald" },
        { name: "Station C: Wok & Asian", completed: 12, time: "11.8 min", onTimeRate: "100.0% on-time", tone: "emerald" },
      ],
      cancellations: [
        { reason: "Out of Stock Ingredient", count: 0, pct: 0, barColor: "bg-amber-500" },
        { reason: "Customer Change of Mind", count: 0, pct: 0, barColor: "bg-blue-500" },
      ],
      auditTrail: [
        {
          orderId: "#TB-1044",
          date: "Today, 14:10",
          customer: "Sarah Connor",
          channel: "Table 4 (Dine-In)",
          items: "Truffle Wagyu Burger, Truffle Fries",
          prepTime: "11.5 min",
          prepColor: "emerald",
          station: "Station A (Grill & Burgers)",
          status: "Delivered",
          statusColor: "emerald",
        },
        {
          orderId: "#TB-1043",
          date: "Today, 13:35",
          customer: "Alex Vance",
          channel: "Counter Takeaway",
          items: "Smash Double Burger, Coke",
          prepTime: "8.8 min",
          prepColor: "emerald",
          station: "Station A (Grill & Burgers)",
          status: "Delivered",
          statusColor: "emerald",
        },
        {
          orderId: "#TB-1042",
          date: "Today, 12:55",
          customer: "David Kim",
          channel: "Delivery Dispatch",
          items: "Quattro Formaggi Pizza, Calamari",
          prepTime: "14.2 min",
          prepColor: "blue",
          station: "Station B (Woodfire Pizza)",
          status: "Out for Delivery",
          statusColor: "purple",
        },
        {
          orderId: "#TB-1041",
          date: "Today, 12:10",
          customer: "Sophea Pich",
          channel: "Table 2 (Dine-In)",
          items: "Spicy Salmon Poke Bowl, Miso Soup",
          prepTime: "10.4 min",
          prepColor: "emerald",
          station: "Station C (Wok & Asian)",
          status: "Delivered",
          statusColor: "emerald",
        },
      ],
    },
    inventory: {
      activeDishes: "48 Items",
      categories: "6 Categories",
      stockAssetValue: "$19,420.00",
      lowStockCount: 2,
      wastageRate: "0.8%",
      wastageDelta: "-1.2% improvement",
      ingredients: [
        { name: "Wagyu Beef Patties (A5 Grade)", category: "Butcher / Proteins", currentStock: "14 pcs", minThreshold: "30 pcs", status: "Critical Low", estimatedCost: "$180.00" },
        { name: "Fresh Salmon Fillets (Sashimi)", category: "Seafood / Raw Bar", currentStock: "4.5 kg", minThreshold: "12.0 kg", status: "Critical Low", estimatedCost: "$120.00" },
        { name: "Mozzarella di Bufala", category: "Dairy & Cheeses", currentStock: "20.0 kg", minThreshold: "18.0 kg", status: "In Stock", estimatedCost: "$210.00" },
        { name: "Artisan Brioche Buns", category: "Bakery", currentStock: "110 pcs", minThreshold: "50 pcs", status: "In Stock", estimatedCost: "$52.00" },
      ],
    },
    customers: {
      totalDiners: "44 Diners",
      growth: "+14.0% today",
      repeatRate: "72.5%",
      clv: "$32.46",
      csat: "5.0 / 5.0",
      reviewsCount: "42 Verified Reviews Today",
      sentiment: { taste: "99%", staff: "100%", speed: "96%", packaging: "98%" },
      topDiners: [
        {
          name: "Michael Chang",
          email: "michael.chang@tech.io",
          tier: "Platinum VIP",
          orders: 2,
          spend: "$126.40",
          favoriteDish: "Dry-Aged Ribeye Steak",
          rewardLabel: "Gift $15 Off",
          toastMsg: "Gift voucher sent to Michael Chang!",
        },
        {
          name: "Sarah Connor",
          email: "sarah.c@sky.net",
          tier: "Platinum VIP",
          orders: 1,
          spend: "$86.35",
          favoriteDish: "Neapolitan Margherita",
          rewardLabel: "Gift $15 Off",
          toastMsg: "VIP invitation sent to Sarah Connor!",
        },
        {
          name: "David Kim",
          email: "david.kim@seoul.kr",
          tier: "Gold Member",
          orders: 1,
          spend: "$70.40",
          favoriteDish: "Spicy Salmon Poke Bowl",
          rewardLabel: "Gift Reward",
          toastMsg: "Free beverage coupon sent to David Kim!",
        },
      ],
    },
  },

  week: {
    periodLabel: "Last 7 Days (Nov 6 – Nov 12, 2026)",
    badges: {
      sales: "$10.8k Week",
      orders: "324 Orders (7D)",
      inventory: "3 Low Stock",
      customers: "324 Diners",
    },
    sales: {
      gross: "$10,850.00",
      grossGrowth: "+14.8%",
      grossSub: "vs last week ($9,450)",
      netProfit: "$7,595.00",
      netMargin: "70.0% Net Margin",
      aov: "$33.48",
      aovGrowth: "+$1.55",
      tax: "$1,085.00",
      cogs: {
        raw: "-$2,387.00",
        rawPct: "22.0%",
        spoilage: "-$162.00",
        spoilagePct: "1.5%",
        packaging: "-$325.50",
        packagingPct: "3.0%",
        commissions: "-$368.50",
        commissionsPct: "3.4%",
        utilities: "-$12.00",
        utilitiesPct: "0.1%",
      },
      reconciledText: "99.7% Reconciled (1 Flag)",
      payments: {
        khqr: { amount: "$4,123.00", pct: 38 },
        cards: { amount: "$3,906.00", pct: 36 },
        cash: { amount: "$1,953.00", pct: 18 },
        wallets: { amount: "$868.00", pct: 8 },
      },
      ordersNormalized: "324 Orders Normalized",
      channels: {
        dineIn: { amount: "$5,967.50", pct: 55, net: "$5,967.50" },
        takeaway: { amount: "$2,821.00", pct: 26, fee: "-$33.85", net: "$2,787.15" },
        deliveryTotal: { amount: "$2,061.50", pct: 19 },
        inHouse: { amount: "$1,075.00", fee: "-$107.50", net: "$967.50" },
        grab: { amount: "$620.00", fee: "-$155.00", net: "$465.00" },
        foodpanda: { amount: "$366.50", fee: "-$80.63", net: "$285.87" },
      },
      peakHours: [
        { label: "Lunch Rush (11:30 AM – 2:00 PM)", amount: "$3,615.00" },
        { label: "Afternoon Lull (2:00 PM – 5:30 PM)", amount: "$1,042.00" },
        { label: "★ Prime Dinner Rush (6:00 PM – 9:30 PM)", amount: "$5,410.00", highlight: true },
        { label: "Late Night (9:30 PM – 11:00 PM)", amount: "$783.00" },
      ],
      transactions: [
        {
          txId: "#TX-9098",
          date: "Nov 11, 2026",
          customer: "Emily Watson",
          channel: "Delivery Storefront",
          channelColor: "purple",
          payment: "Visa Card",
          paymentIcon: "card",
          gross: "$72.50",
          tax: "$7.25",
          discount: "$0.00",
          net: "$79.75",
          status: "Settled",
        },
        {
          txId: "#TX-9085",
          date: "Nov 10, 2026",
          customer: "Michael Chang (VIP)",
          channel: "Table 12 (VIP Hall)",
          channelColor: "emerald",
          payment: "ABA KHQR",
          paymentIcon: "qr",
          gross: "$188.00",
          tax: "$18.80",
          discount: "-$15.00",
          net: "$191.80",
          status: "Settled",
        },
        {
          txId: "#TX-9072",
          date: "Nov 09, 2026",
          customer: "Jessica Chen",
          channel: "Takeaway Counter",
          channelColor: "blue",
          payment: "Cash USD",
          paymentIcon: "cash",
          gross: "$34.00",
          tax: "$3.40",
          discount: "$0.00",
          net: "$37.40",
          status: "Settled",
        },
        {
          txId: "#TX-9061",
          date: "Nov 08, 2026",
          customer: "Sarah Connor (VIP)",
          channel: "Table 4 (Dine-In)",
          channelColor: "emerald",
          payment: "Mastercard",
          paymentIcon: "card",
          gross: "$96.00",
          tax: "$9.60",
          discount: "$0.00",
          net: "$105.60",
          status: "Settled",
        },
        {
          txId: "#TX-9053",
          date: "Nov 07, 2026",
          customer: "Rathana Keo",
          channel: "Delivery Storefront",
          channelColor: "purple",
          payment: "ABA KHQR",
          paymentIcon: "qr",
          gross: "$47.50",
          tax: "$4.75",
          discount: "$0.00",
          net: "$52.25",
          status: "Refunded",
        },
      ],
    },
    orders: {
      totalOrders: "324 Orders",
      growth: "+28 vs last week",
      fulfillmentRate: "98.8%",
      deliveredCount: "320 Delivered",
      cancelledCount: "4 Cancelled",
      avgPrepTime: "13.1 min",
      turnover: "40.5 min",
      turnoverTurns: "2.6 turns/table",
      stations: [
        { name: "Station A: Grill & Burgers", completed: 112, time: "10.9 min", onTimeRate: "99.1% on-time", tone: "emerald" },
        { name: "Station B: Woodfire Pizza", completed: 98, time: "14.8 min", onTimeRate: "97.5% on-time", tone: "amber" },
        { name: "Station C: Wok & Asian", completed: 114, time: "12.2 min", onTimeRate: "99.4% on-time", tone: "emerald" },
      ],
      cancellations: [
        { reason: "Out of Stock Ingredient (Salmon)", count: 2, pct: 50, barColor: "bg-amber-500" },
        { reason: "Customer Timeout", count: 2, pct: 50, barColor: "bg-blue-500" },
      ],
      auditTrail: [
        {
          orderId: "#TB-1038",
          date: "Nov 11, 19:20",
          customer: "Emily Watson",
          channel: "Delivery Dispatch",
          items: "Quattro Formaggi Pizza x2, Calamari",
          prepTime: "14.8 min",
          prepColor: "blue",
          station: "Station B (Woodfire Pizza)",
          status: "Delivered",
          statusColor: "emerald",
        },
        {
          orderId: "#TB-1035",
          date: "Nov 10, 20:05",
          customer: "Michael Chang",
          channel: "Table 12 (Dine-In)",
          items: "Seafood Hotpot Set, Wagyu Burger",
          prepTime: "16.2 min",
          prepColor: "amber",
          station: "Station A (Grill & Burgers)",
          status: "Delivered",
          statusColor: "emerald",
        },
        {
          orderId: "#TB-1031",
          date: "Nov 09, 12:40",
          customer: "Jessica Chen",
          channel: "Takeaway Counter",
          items: "Crispy Enoki, Truffle Fries",
          prepTime: "8.5 min",
          prepColor: "emerald",
          station: "Station C (Wok & Asian)",
          status: "Delivered",
          statusColor: "emerald",
        },
        {
          orderId: "#TB-1027",
          date: "Nov 07, 18:15",
          customer: "Rathana Keo",
          channel: "Delivery Dispatch",
          items: "Smoked Chipotle Burger",
          prepTime: "12.0 min",
          prepColor: "emerald",
          station: "Station A (Grill & Burgers)",
          status: "Cancelled",
          statusColor: "red",
        },
      ],
    },
    inventory: {
      activeDishes: "48 Items",
      categories: "6 Categories",
      stockAssetValue: "$18,920.00",
      lowStockCount: 3,
      wastageRate: "1.4%",
      wastageDelta: "-0.5% improvement",
      ingredients: [
        { name: "Wagyu Beef Patties (A5 Grade)", category: "Butcher / Proteins", currentStock: "14 pcs", minThreshold: "30 pcs", status: "Critical Low", estimatedCost: "$180.00" },
        { name: "Fresh Salmon Fillets (Sashimi)", category: "Seafood / Raw Bar", currentStock: "4.5 kg", minThreshold: "12.0 kg", status: "Critical Low", estimatedCost: "$120.00" },
        { name: "Mozzarella di Bufala", category: "Dairy & Cheeses", currentStock: "8.0 kg", minThreshold: "18.0 kg", status: "Low Stock", estimatedCost: "$95.00" },
        { name: "Artisan Brioche Buns", category: "Bakery", currentStock: "95 pcs", minThreshold: "50 pcs", status: "In Stock", estimatedCost: "$45.00" },
      ],
    },
    customers: {
      totalDiners: "324 Diners",
      growth: "+9.4% new guests",
      repeatRate: "66.2%",
      clv: "$98.40",
      csat: "4.9 / 5.0",
      reviewsCount: "310 Verified Reviews",
      sentiment: { taste: "98%", staff: "99%", speed: "94%", packaging: "97%" },
      topDiners: [
        {
          name: "Michael Chang",
          email: "michael.chang@tech.io",
          tier: "Platinum VIP",
          orders: 6,
          spend: "$318.20",
          favoriteDish: "Dry-Aged Ribeye Steak",
          rewardLabel: "Gift $15 Off",
          toastMsg: "Gift voucher sent to Michael Chang!",
        },
        {
          name: "Sarah Connor",
          email: "sarah.c@sky.net",
          tier: "Platinum VIP",
          orders: 5,
          spend: "$245.50",
          favoriteDish: "Neapolitan Margherita",
          rewardLabel: "Gift $15 Off",
          toastMsg: "VIP Dining invitation sent to Sarah Connor!",
        },
        {
          name: "Alex Vance",
          email: "alex.vance@example.com",
          tier: "Gold Member",
          orders: 4,
          spend: "$162.80",
          favoriteDish: "Truffle Wagyu Burger",
          rewardLabel: "Gift Reward",
          toastMsg: "Free beverage coupon sent to Alex Vance!",
        },
      ],
    },
  },

  month: {
    periodLabel: "This Month (Nov 2026)",
    badges: {
      sales: "$42.8k MTD",
      orders: "98.2% On-Time",
      inventory: "4 Low Stock",
      customers: "3,840 Diners",
    },
    sales: {
      gross: "$42,850.00",
      grossGrowth: "+14.8%",
      grossSub: "vs previous month",
      netProfit: "$29,995.00",
      netMargin: "70.0% Net Margin",
      aov: "$33.48",
      aovGrowth: "+$2.10",
      tax: "$4,285.00",
      cogs: {
        raw: "-$9,427.00",
        rawPct: "22.0%",
        spoilage: "-$642.00",
        spoilagePct: "1.5%",
        packaging: "-$1,285.50",
        packagingPct: "3.0%",
        commissions: "-$1,460.50",
        commissionsPct: "3.4%",
        utilities: "-$40.00",
        utilitiesPct: "0.1%",
      },
      reconciledText: "99.2% Reconciled (3 Flags)",
      payments: {
        khqr: { amount: "$16,280.00", pct: 38 },
        cards: { amount: "$15,420.00", pct: 36 },
        cash: { amount: "$7,710.00", pct: 18 },
        wallets: { amount: "$3,440.00", pct: 8 },
      },
      ordersNormalized: "1,280 Orders Normalized",
      channels: {
        dineIn: { amount: "$23,560", pct: 55, net: "$23,560.00" },
        takeaway: { amount: "$11,140", pct: 26, fee: "-$134", net: "$11,006.32" },
        deliveryTotal: { amount: "$8,150", pct: 19 },
        inHouse: { amount: "$4,250", fee: "-$425", net: "$3,825.00" },
        grab: { amount: "$2,450", fee: "-$613", net: "$1,837.50" },
        foodpanda: { amount: "$1,450", fee: "-$319", net: "$1,131.00" },
      },
      peakHours: [
        { label: "Lunch Rush (11:30 AM – 2:00 PM)", amount: "$14,280.00" },
        { label: "Afternoon Lull (2:00 PM – 5:30 PM)", amount: "$4,120.00" },
        { label: "★ Prime Dinner Rush (6:00 PM – 9:30 PM)", amount: "$21,350.00", highlight: true },
        { label: "Late Night (9:30 PM – 11:00 PM)", amount: "$3,100.00" },
      ],
      transactions: [
        {
          txId: "#TX-9042",
          date: "Nov 10, 2026",
          customer: "Sarah Connor (VIP)",
          channel: "Table 4 (Dine-In)",
          channelColor: "emerald",
          payment: "Visa Card",
          paymentIcon: "card",
          gross: "$78.50",
          tax: "$7.85",
          discount: "$0.00",
          net: "$86.35",
          status: "Settled",
        },
        {
          txId: "#TX-9041",
          date: "Nov 09, 2026",
          customer: "Alex Vance",
          channel: "Takeaway Counter",
          channelColor: "blue",
          payment: "ABA KHQR",
          paymentIcon: "qr",
          gross: "$42.00",
          tax: "$4.20",
          discount: "-$5.00",
          net: "$41.20",
          status: "Settled",
        },
        {
          txId: "#TX-9040",
          date: "Nov 06, 2026",
          customer: "David Kim",
          channel: "Delivery Storefront",
          channelColor: "purple",
          payment: "Mastercard",
          paymentIcon: "card",
          gross: "$64.00",
          tax: "$6.40",
          discount: "$0.00",
          net: "$70.40",
          status: "Settled",
        },
        {
          txId: "#TX-9039",
          date: "Nov 03, 2026",
          customer: "Walk-in Patron",
          channel: "Table 2 (Dine-In)",
          channelColor: "emerald",
          payment: "Cash USD",
          paymentIcon: "cash",
          gross: "$29.50",
          tax: "$2.95",
          discount: "$0.00",
          net: "$32.45",
          status: "Settled",
        },
      ],
    },
    orders: {
      totalOrders: "1,280 Orders",
      growth: "+8.5% volume",
      fulfillmentRate: "98.2%",
      deliveredCount: "1,257 Delivered",
      cancelledCount: "23 Cancelled",
      avgPrepTime: "13.5 min",
      turnover: "42.0 min",
      turnoverTurns: "2.4 turns/table",
      stations: [
        { name: "Station A: Grill & Burgers", completed: 412, time: "11.2 min", onTimeRate: "99.1% on-time", tone: "emerald" },
        { name: "Station B: Woodfire Pizza", completed: 348, time: "15.4 min", onTimeRate: "96.2% on-time", tone: "amber" },
        { name: "Station C: Wok & Asian", completed: 520, time: "12.8 min", onTimeRate: "98.8% on-time", tone: "emerald" },
      ],
      cancellations: [
        { reason: "Out of Stock Ingredient (Fresh Salmon)", count: 10, pct: 43.5, barColor: "bg-amber-500" },
        { reason: "Customer Change of Mind / Timeout", count: 6, pct: 26.1, barColor: "bg-blue-500" },
        { reason: "Kitchen Rush Delay Exceeded", count: 4, pct: 17.4, barColor: "bg-red-500" },
        { reason: "Accidental Double POS Entry", count: 3, pct: 13.0, barColor: "bg-purple-500" },
      ],
      auditTrail: [
        {
          orderId: "#TB-1024",
          date: "Nov 10, 14:25",
          customer: "Sarah Connor",
          channel: "Table 4 (Dine-In)",
          items: "Truffle Pizza, Caesar Salad, Red Wine",
          prepTime: "12.5 min",
          prepColor: "emerald",
          station: "Station B (Woodfire Pizza)",
          status: "Delivered",
          statusColor: "emerald",
        },
        {
          orderId: "#TB-1023",
          date: "Nov 08, 13:10",
          customer: "Alex Vance",
          channel: "Counter Takeaway",
          items: "Smash Double Burger, Fries, Coke",
          prepTime: "9.2 min",
          prepColor: "emerald",
          station: "Station A (Grill & Burgers)",
          status: "Delivered",
          statusColor: "emerald",
        },
        {
          orderId: "#TB-1022",
          date: "Nov 04, 19:45",
          customer: "David Kim",
          channel: "Delivery Dispatch",
          items: "Spicy Salmon Poke Bowl, Miso Soup",
          prepTime: "24.1 min",
          prepColor: "blue",
          station: "Station C (Wok & Asian)",
          status: "Out for Delivery",
          statusColor: "purple",
        },
      ],
    },
    inventory: {
      activeDishes: "48 Items",
      categories: "6 Categories",
      stockAssetValue: "$18,650.00",
      lowStockCount: 4,
      wastageRate: "1.6%",
      wastageDelta: "-0.4% improvement",
      ingredients: [
        { name: "Wagyu Beef Patties (A5 Grade)", category: "Butcher / Proteins", currentStock: "14 pcs", minThreshold: "30 pcs", status: "Critical Low", estimatedCost: "$180.00" },
        { name: "Fresh Salmon Fillets (Sashimi)", category: "Seafood / Raw Bar", currentStock: "4.5 kg", minThreshold: "12.0 kg", status: "Critical Low", estimatedCost: "$120.00" },
        { name: "Mozzarella di Bufala", category: "Dairy & Cheeses", currentStock: "8.0 kg", minThreshold: "18.0 kg", status: "Low Stock", estimatedCost: "$95.00" },
        { name: "Artisan Brioche Buns", category: "Bakery", currentStock: "95 pcs", minThreshold: "50 pcs", status: "In Stock", estimatedCost: "$45.00" },
        { name: "San Marzano Italian Tomatoes", category: "Pantry Canned", currentStock: "45 cans", minThreshold: "25 cans", status: "In Stock", estimatedCost: "$65.00" },
      ],
    },
    customers: {
      totalDiners: "3,840 Diners",
      growth: "+12.4% new guests",
      repeatRate: "64.8%",
      clv: "$192.40",
      csat: "4.9 / 5.0",
      reviewsCount: "1,420 Verified Reviews",
      sentiment: { taste: "98%", staff: "99%", speed: "93%", packaging: "97%" },
      topDiners: [
        {
          name: "Michael Chang",
          email: "michael.chang@tech.io",
          tier: "Platinum VIP",
          orders: 31,
          spend: "$890.00",
          favoriteDish: "Dry-Aged Ribeye Steak",
          rewardLabel: "Gift $15 Off",
          toastMsg: "Gift voucher sent to Michael Chang!",
        },
        {
          name: "Sarah Connor",
          email: "sarah.c@sky.net",
          tier: "Platinum VIP",
          orders: 24,
          spend: "$620.00",
          favoriteDish: "Neapolitan Margherita",
          rewardLabel: "Gift $15 Off",
          toastMsg: "VIP Dining invitation sent to Sarah Connor!",
        },
        {
          name: "Alex Vance",
          email: "alex.vance@example.com",
          tier: "Gold Member",
          orders: 18,
          spend: "$485.50",
          favoriteDish: "Truffle Wagyu Burger",
          rewardLabel: "Gift Reward",
          toastMsg: "Free beverage coupon sent to Alex Vance!",
        },
      ],
    },
  },

  quarter: {
    periodLabel: "This Quarter (Q4 2026)",
    badges: {
      sales: "$128.4k QTD",
      orders: "3,760 Orders (Q4)",
      inventory: "5 Low Stock",
      customers: "6,420 Diners",
    },
    sales: {
      gross: "$128,400.00",
      grossGrowth: "+16.5%",
      grossSub: "vs Q3 2026 ($110,200)",
      netProfit: "$89,880.00",
      netMargin: "70.0% Net Margin",
      aov: "$34.15",
      aovGrowth: "+$2.80",
      tax: "$12,840.00",
      cogs: {
        raw: "-$28,248.00",
        rawPct: "22.0%",
        spoilage: "-$1,926.00",
        spoilagePct: "1.5%",
        packaging: "-$3,852.00",
        packagingPct: "3.0%",
        commissions: "-$4,365.00",
        commissionsPct: "3.4%",
        utilities: "-$129.00",
        utilitiesPct: "0.1%",
      },
      reconciledText: "99.4% Reconciled (6 Flags)",
      payments: {
        khqr: { amount: "$48,792.00", pct: 38 },
        cards: { amount: "$46,224.00", pct: 36 },
        cash: { amount: "$23,112.00", pct: 18 },
        wallets: { amount: "$10,272.00", pct: 8 },
      },
      ordersNormalized: "3,760 Orders Normalized",
      channels: {
        dineIn: { amount: "$70,620", pct: 55, net: "$70,620.00" },
        takeaway: { amount: "$33,384", pct: 26, fee: "-$400", net: "$32,983.40" },
        deliveryTotal: { amount: "$24,396", pct: 19 },
        inHouse: { amount: "$12,720", fee: "-$1,272", net: "$11,448.00" },
        grab: { amount: "$7,340", fee: "-$1,835", net: "$5,505.00" },
        foodpanda: { amount: "$4,336", fee: "-$954", net: "$3,382.00" },
      },
      peakHours: [
        { label: "Lunch Rush (11:30 AM – 2:00 PM)", amount: "$42,840.00" },
        { label: "Afternoon Lull (2:00 PM – 5:30 PM)", amount: "$12,360.00" },
        { label: "★ Prime Dinner Rush (6:00 PM – 9:30 PM)", amount: "$63,900.00", highlight: true },
        { label: "Late Night (9:30 PM – 11:00 PM)", amount: "$9,300.00" },
      ],
      transactions: [
        {
          txId: "#TX-9042",
          date: "Nov 10, 2026",
          customer: "Sarah Connor (VIP)",
          channel: "Table 4 (Dine-In)",
          channelColor: "emerald",
          payment: "Visa Card",
          paymentIcon: "card",
          gross: "$78.50",
          tax: "$7.85",
          discount: "$0.00",
          net: "$86.35",
          status: "Settled",
        },
        {
          txId: "#TX-8812",
          date: "Oct 28, 2026",
          customer: "BKK Corporate Group",
          channel: "VIP Catering Banquet",
          channelColor: "emerald",
          payment: "ABA KHQR",
          paymentIcon: "qr",
          gross: "$1,250.00",
          tax: "$125.00",
          discount: "-$75.00",
          net: "$1,300.00",
          status: "Settled",
        },
        {
          txId: "#TX-8640",
          date: "Oct 15, 2026",
          customer: "Vannak & Team",
          channel: "Takeaway Bulk",
          channelColor: "blue",
          payment: "Mastercard",
          paymentIcon: "card",
          gross: "$320.00",
          tax: "$32.00",
          discount: "$0.00",
          net: "$352.00",
          status: "Settled",
        },
      ],
    },
    orders: {
      totalOrders: "3,760 Orders",
      growth: "+16.5% volume",
      fulfillmentRate: "98.1%",
      deliveredCount: "3,689 Delivered",
      cancelledCount: "71 Cancelled",
      avgPrepTime: "13.7 min",
      turnover: "43.0 min",
      turnoverTurns: "2.3 turns/table",
      stations: [
        { name: "Station A: Grill & Burgers", completed: 1210, time: "11.4 min", onTimeRate: "98.9% on-time", tone: "emerald" },
        { name: "Station B: Woodfire Pizza", completed: 1050, time: "15.6 min", onTimeRate: "96.0% on-time", tone: "amber" },
        { name: "Station C: Wok & Asian", completed: 1500, time: "13.0 min", onTimeRate: "98.7% on-time", tone: "emerald" },
      ],
      cancellations: [
        { reason: "Out of Stock Ingredient", count: 31, pct: 43.7, barColor: "bg-amber-500" },
        { reason: "Customer Timeout", count: 22, pct: 31.0, barColor: "bg-blue-500" },
        { reason: "Kitchen Rush Delay", count: 18, pct: 25.3, barColor: "bg-red-500" },
      ],
      auditTrail: [
        {
          orderId: "#TB-1024",
          date: "Nov 10, 2026",
          customer: "Sarah Connor",
          channel: "Table 4 (Dine-In)",
          items: "Truffle Pizza, Caesar Salad",
          prepTime: "12.5 min",
          prepColor: "emerald",
          station: "Station B (Woodfire Pizza)",
          status: "Delivered",
          statusColor: "emerald",
        },
        {
          orderId: "#TB-0812",
          date: "Oct 28, 2026",
          customer: "BKK Corporate Group",
          channel: "VIP Catering Hall",
          items: "25x Wagyu Burgers, 12x Pizzas",
          prepTime: "28.0 min",
          prepColor: "amber",
          station: "All Stations Sync",
          status: "Delivered",
          statusColor: "emerald",
        },
      ],
    },
    inventory: {
      activeDishes: "48 Items",
      categories: "6 Categories",
      stockAssetValue: "$22,400.00",
      lowStockCount: 5,
      wastageRate: "1.7%",
      wastageDelta: "-0.3% improvement",
      ingredients: [
        { name: "Wagyu Beef Patties (A5 Grade)", category: "Butcher / Proteins", currentStock: "14 pcs", minThreshold: "30 pcs", status: "Critical Low", estimatedCost: "$180.00" },
        { name: "Fresh Salmon Fillets (Sashimi)", category: "Seafood / Raw Bar", currentStock: "4.5 kg", minThreshold: "12.0 kg", status: "Critical Low", estimatedCost: "$120.00" },
        { name: "Mozzarella di Bufala", category: "Dairy & Cheeses", currentStock: "8.0 kg", minThreshold: "18.0 kg", status: "Low Stock", estimatedCost: "$95.00" },
        { name: "White Truffle Oil (Alba)", category: "Specialty Oils", currentStock: "2 bottles", minThreshold: "6 bottles", status: "Low Stock", estimatedCost: "$160.00" },
      ],
    },
    customers: {
      totalDiners: "6,420 Diners",
      growth: "+18.1% new guests",
      repeatRate: "65.4%",
      clv: "$215.80",
      csat: "4.9 / 5.0",
      reviewsCount: "4,180 Verified Reviews",
      sentiment: { taste: "98%", staff: "99%", speed: "93%", packaging: "97%" },
      topDiners: [
        {
          name: "Michael Chang",
          email: "michael.chang@tech.io",
          tier: "Platinum VIP",
          orders: 68,
          spend: "$2,140.00",
          favoriteDish: "Dry-Aged Ribeye Steak",
          rewardLabel: "Gift $25 Off",
          toastMsg: "Q4 VIP voucher sent to Michael Chang!",
        },
        {
          name: "Sarah Connor",
          email: "sarah.c@sky.net",
          tier: "Platinum VIP",
          orders: 52,
          spend: "$1,680.00",
          favoriteDish: "Neapolitan Margherita",
          rewardLabel: "Gift $20 Off",
          toastMsg: "Q4 VIP invitation sent to Sarah Connor!",
        },
      ],
    },
  },

  year: {
    periodLabel: "Year to Date (Fiscal 2026)",
    badges: {
      sales: "$486.2k YTD",
      orders: "13,810 Orders",
      inventory: "4 Low Stock",
      customers: "14,200 Diners",
    },
    sales: {
      gross: "$486,200.00",
      grossGrowth: "+24.2%",
      grossSub: "vs FY 2025 ($391,400)",
      netProfit: "$340,340.00",
      netMargin: "70.0% Net Margin",
      aov: "$35.20",
      aovGrowth: "+$3.40",
      tax: "$48,620.00",
      cogs: {
        raw: "-$106,964.00",
        rawPct: "22.0%",
        spoilage: "-$7,293.00",
        spoilagePct: "1.5%",
        packaging: "-$14,586.00",
        packagingPct: "3.0%",
        commissions: "-$16,530.00",
        commissionsPct: "3.4%",
        utilities: "-$487.00",
        utilitiesPct: "0.1%",
      },
      reconciledText: "99.6% Reconciled (12 Flags)",
      payments: {
        khqr: { amount: "$184,756.00", pct: 38 },
        cards: { amount: "$175,032.00", pct: 36 },
        cash: { amount: "$87,516.00", pct: 18 },
        wallets: { amount: "$38,896.00", pct: 8 },
      },
      ordersNormalized: "13,810 Orders Normalized",
      channels: {
        dineIn: { amount: "$267,410", pct: 55, net: "$267,410.00" },
        takeaway: { amount: "$126,412", pct: 26, fee: "-$1,517", net: "$124,895.00" },
        deliveryTotal: { amount: "$92,378", pct: 19 },
        inHouse: { amount: "$48,160", fee: "-$4,816", net: "$43,344.00" },
        grab: { amount: "$27,760", fee: "-$6,940", net: "$20,820.00" },
        foodpanda: { amount: "$16,458", fee: "-$3,620", net: "$12,838.00" },
      },
      peakHours: [
        { label: "Lunch Rush (11:30 AM – 2:00 PM)", amount: "$162,100.00" },
        { label: "Afternoon Lull (2:00 PM – 5:30 PM)", amount: "$46,800.00" },
        { label: "★ Prime Dinner Rush (6:00 PM – 9:30 PM)", amount: "$242,300.00", highlight: true },
        { label: "Late Night (9:30 PM – 11:00 PM)", amount: "$35,000.00" },
      ],
      transactions: [
        {
          txId: "#TX-9042",
          date: "Nov 10, 2026",
          customer: "Sarah Connor (VIP)",
          channel: "Table 4 (Dine-In)",
          channelColor: "emerald",
          payment: "Visa Card",
          paymentIcon: "card",
          gross: "$78.50",
          tax: "$7.85",
          discount: "$0.00",
          net: "$86.35",
          status: "Settled",
        },
        {
          txId: "#TX-7102",
          date: "Aug 14, 2026",
          customer: "Phnom Penh Fintech Gala",
          channel: "Full Venue Banquet",
          channelColor: "emerald",
          payment: "ABA KHQR",
          paymentIcon: "qr",
          gross: "$4,800.00",
          tax: "$480.00",
          discount: "-$250.00",
          net: "$5,030.00",
          status: "Settled",
        },
        {
          txId: "#TX-5411",
          date: "May 02, 2026",
          customer: "Alex Vance",
          channel: "Takeaway Counter",
          channelColor: "blue",
          payment: "Mastercard",
          paymentIcon: "card",
          gross: "$148.00",
          tax: "$14.80",
          discount: "$0.00",
          net: "$162.80",
          status: "Settled",
        },
      ],
    },
    orders: {
      totalOrders: "13,810 Orders",
      growth: "+24.2% YoY",
      fulfillmentRate: "98.4%",
      deliveredCount: "13,589 Delivered",
      cancelledCount: "221 Cancelled",
      avgPrepTime: "13.4 min",
      turnover: "41.2 min",
      turnoverTurns: "2.5 turns/table",
      stations: [
        { name: "Station A: Grill & Burgers", completed: 4520, time: "11.0 min", onTimeRate: "99.2% on-time", tone: "emerald" },
        { name: "Station B: Woodfire Pizza", completed: 3890, time: "15.1 min", onTimeRate: "96.8% on-time", tone: "amber" },
        { name: "Station C: Wok & Asian", completed: 5400, time: "12.5 min", onTimeRate: "99.0% on-time", tone: "emerald" },
      ],
      cancellations: [
        { reason: "Out of Stock Ingredient", count: 96, pct: 43.4, barColor: "bg-amber-500" },
        { reason: "Customer Timeout", count: 65, pct: 29.4, barColor: "bg-blue-500" },
        { reason: "Kitchen Rush Delay", count: 60, pct: 27.2, barColor: "bg-red-500" },
      ],
      auditTrail: [
        {
          orderId: "#TB-1024",
          date: "Nov 10, 2026",
          customer: "Sarah Connor",
          channel: "Table 4 (Dine-In)",
          items: "Truffle Pizza, Caesar Salad",
          prepTime: "12.5 min",
          prepColor: "emerald",
          station: "Station B (Woodfire Pizza)",
          status: "Delivered",
          statusColor: "emerald",
        },
        {
          orderId: "#TB-0488",
          date: "Aug 14, 2026",
          customer: "Phnom Penh Fintech Gala",
          channel: "VIP Event Catering",
          items: "80x Platter Sets, 120x Beverages",
          prepTime: "34.0 min",
          prepColor: "amber",
          station: "All Kitchen Stations",
          status: "Delivered",
          statusColor: "emerald",
        },
      ],
    },
    inventory: {
      activeDishes: "48 Items",
      categories: "6 Categories",
      stockAssetValue: "$18,650.00",
      lowStockCount: 4,
      wastageRate: "1.5%",
      wastageDelta: "-0.8% YoY improvement",
      ingredients: [
        { name: "Wagyu Beef Patties (A5 Grade)", category: "Butcher / Proteins", currentStock: "14 pcs", minThreshold: "30 pcs", status: "Critical Low", estimatedCost: "$180.00" },
        { name: "Fresh Salmon Fillets (Sashimi)", category: "Seafood / Raw Bar", currentStock: "4.5 kg", minThreshold: "12.0 kg", status: "Critical Low", estimatedCost: "$120.00" },
        { name: "Mozzarella di Bufala", category: "Dairy & Cheeses", currentStock: "8.0 kg", minThreshold: "18.0 kg", status: "Low Stock", estimatedCost: "$95.00" },
        { name: "Artisan Brioche Buns", category: "Bakery", currentStock: "95 pcs", minThreshold: "50 pcs", status: "In Stock", estimatedCost: "$45.00" },
      ],
    },
    customers: {
      totalDiners: "14,200 Diners",
      growth: "+28.5% YoY",
      repeatRate: "68.2%",
      clv: "$342.40",
      csat: "4.9 / 5.0",
      reviewsCount: "11,480 Verified Reviews",
      sentiment: { taste: "98%", staff: "99%", speed: "94%", packaging: "97%" },
      topDiners: [
        {
          name: "Michael Chang",
          email: "michael.chang@tech.io",
          tier: "Platinum VIP",
          orders: 142,
          spend: "$4,820.00",
          favoriteDish: "Dry-Aged Ribeye Steak",
          rewardLabel: "Annual VIP Plaque",
          toastMsg: "Annual VIP reward sent to Michael Chang!",
        },
        {
          name: "Sarah Connor",
          email: "sarah.c@sky.net",
          tier: "Platinum VIP",
          orders: 118,
          spend: "$3,690.00",
          favoriteDish: "Neapolitan Margherita",
          rewardLabel: "Annual VIP Plaque",
          toastMsg: "Annual VIP reward sent to Sarah Connor!",
        },
      ],
    },
  },

  shift: {
    periodLabel: "Shift Closings (Morning / Lunch / Dinner / Night)",
    badges: {
      sales: "$3,850 Shifts",
      orders: "118 Shift Tickets",
      inventory: "2 Low Stock",
      customers: "118 Shift Diners",
    },
    sales: {
      gross: "$3,850.00",
      grossGrowth: "+11.2%",
      grossSub: "cash drawer 100% balanced",
      netProfit: "$2,695.00",
      netMargin: "70.0% Net Margin",
      aov: "$32.62",
      aovGrowth: "+$1.40",
      tax: "$385.00",
      cogs: {
        raw: "-$847.00",
        rawPct: "22.0%",
        spoilage: "-$57.75",
        spoilagePct: "1.5%",
        packaging: "-$115.50",
        packagingPct: "3.0%",
        commissions: "-$130.90",
        commissionsPct: "3.4%",
        utilities: "-$3.85",
        utilitiesPct: "0.1%",
      },
      reconciledText: "100% Till Reconciled (0 Flags)",
      payments: {
        khqr: { amount: "$1,463.00", pct: 38 },
        cards: { amount: "$1,386.00", pct: 36 },
        cash: { amount: "$693.00", pct: 18 },
        wallets: { amount: "$308.00", pct: 8 },
      },
      ordersNormalized: "118 Shift Tickets",
      channels: {
        dineIn: { amount: "$2,117.50", pct: 55, net: "$2,117.50" },
        takeaway: { amount: "$1,001.00", pct: 26, fee: "-$12.01", net: "$988.99" },
        deliveryTotal: { amount: "$731.50", pct: 19 },
        inHouse: { amount: "$385.00", fee: "-$38.50", net: "$346.50" },
        grab: { amount: "$220.00", fee: "-$55.00", net: "$165.00" },
        foodpanda: { amount: "$126.50", fee: "-$27.83", net: "$98.67" },
      },
      peakHours: [
        { label: "Morning Shift (06:00 – 11:00)", amount: "$480.00" },
        { label: "Lunch Shift (11:00 – 17:00)", amount: "$1,420.00" },
        { label: "★ Dinner Shift (17:00 – 23:00)", amount: "$1,650.00", highlight: true },
        { label: "Night Shift (23:00 – 04:00)", amount: "$300.00" },
      ],
      transactions: [
        {
          txId: "#SHF-DIN-04",
          date: "Dinner Shift Close",
          customer: "Shift Lead: Sarah M.",
          channel: "Main POS Drawer",
          channelColor: "emerald",
          payment: "KHQR + Cash",
          paymentIcon: "qr",
          gross: "$1,650.00",
          tax: "$165.00",
          discount: "$0.00",
          net: "$1,815.00",
          status: "Settled",
        },
        {
          txId: "#SHF-LUN-03",
          date: "Lunch Shift Close",
          customer: "Shift Lead: Sokha R.",
          channel: "Main POS Drawer",
          channelColor: "blue",
          payment: "Visa + KHQR",
          paymentIcon: "card",
          gross: "$1,420.00",
          tax: "$142.00",
          discount: "-$20.00",
          net: "$1,542.00",
          status: "Settled",
        },
      ],
    },
    orders: {
      totalOrders: "118 Orders",
      growth: "4 shifts closed",
      fulfillmentRate: "99.2%",
      deliveredCount: "117 Delivered",
      cancelledCount: "1 Cancelled",
      avgPrepTime: "12.9 min",
      turnover: "40.0 min",
      turnoverTurns: "2.7 turns/table",
      stations: [
        { name: "Station A: Grill & Burgers", completed: 42, time: "10.8 min", onTimeRate: "99.5% on-time", tone: "emerald" },
        { name: "Station B: Woodfire Pizza", completed: 35, time: "14.5 min", onTimeRate: "98.0% on-time", tone: "emerald" },
        { name: "Station C: Wok & Asian", completed: 41, time: "12.0 min", onTimeRate: "99.2% on-time", tone: "emerald" },
      ],
      cancellations: [
        { reason: "Accidental POS Entry (Night Shift)", count: 1, pct: 100, barColor: "bg-purple-500" },
      ],
      auditTrail: [
        {
          orderId: "#TB-SHF-88",
          date: "Dinner Shift",
          customer: "Table 9 Group",
          channel: "Dine-In POS",
          items: "4x Wagyu Burger, 2x Margherita",
          prepTime: "12.2 min",
          prepColor: "emerald",
          station: "Station A & B",
          status: "Delivered",
          statusColor: "emerald",
        },
      ],
    },
    inventory: {
      activeDishes: "48 Items",
      categories: "6 Categories",
      stockAssetValue: "$18,950.00",
      lowStockCount: 2,
      wastageRate: "1.1%",
      wastageDelta: "Shift end count verified",
      ingredients: [
        { name: "Wagyu Beef Patties (A5 Grade)", category: "Butcher / Proteins", currentStock: "14 pcs", minThreshold: "30 pcs", status: "Critical Low", estimatedCost: "$180.00" },
        { name: "Fresh Salmon Fillets (Sashimi)", category: "Seafood / Raw Bar", currentStock: "4.5 kg", minThreshold: "12.0 kg", status: "Critical Low", estimatedCost: "$120.00" },
      ],
    },
    customers: {
      totalDiners: "118 Diners",
      growth: "Across 4 shifts",
      repeatRate: "68.0%",
      clv: "$32.62",
      csat: "4.9 / 5.0",
      reviewsCount: "95 Shift Reviews",
      sentiment: { taste: "98%", staff: "99%", speed: "95%", packaging: "97%" },
      topDiners: [
        {
          name: "Michael Chang",
          email: "michael.chang@tech.io",
          tier: "Platinum VIP",
          orders: 2,
          spend: "$148.00",
          favoriteDish: "Dry-Aged Ribeye Steak",
          rewardLabel: "Gift $15 Off",
          toastMsg: "Gift voucher sent to Michael Chang!",
        },
      ],
    },
  },

  weekend: {
    periodLabel: "Weekend vs Weekday Split (Fri – Sun Peak)",
    badges: {
      sales: "$24.8k Weekend",
      orders: "740 Weekend Orders",
      inventory: "3 Low Stock",
      customers: "2,150 Diners",
    },
    sales: {
      gross: "$24,853.00",
      grossGrowth: "+22.4%",
      grossSub: "58% of total monthly trade",
      netProfit: "$17,397.10",
      netMargin: "70.0% Net Margin",
      aov: "$38.20",
      aovGrowth: "+$4.72",
      tax: "$2,485.30",
      cogs: {
        raw: "-$5,467.66",
        rawPct: "22.0%",
        spoilage: "-$372.80",
        spoilagePct: "1.5%",
        packaging: "-$745.59",
        packagingPct: "3.0%",
        commissions: "-$845.00",
        commissionsPct: "3.4%",
        utilities: "-$24.85",
        utilitiesPct: "0.1%",
      },
      reconciledText: "99.4% Reconciled (2 Flags)",
      payments: {
        khqr: { amount: "$9,444.14", pct: 38 },
        cards: { amount: "$8,947.08", pct: 36 },
        cash: { amount: "$4,473.54", pct: 18 },
        wallets: { amount: "$1,988.24", pct: 8 },
      },
      ordersNormalized: "740 Weekend Orders",
      channels: {
        dineIn: { amount: "$15,408", pct: 62, net: "$15,408.00" },
        takeaway: { amount: "$5,468", pct: 22, fee: "-$65", net: "$5,403.00" },
        deliveryTotal: { amount: "$3,977", pct: 16 },
        inHouse: { amount: "$2,100", fee: "-$210", net: "$1,890.00" },
        grab: { amount: "$1,180", fee: "-$295", net: "$885.00" },
        foodpanda: { amount: "$697", fee: "-$153", net: "$544.00" },
      },
      peakHours: [
        { label: "Saturday Brunch & Lunch", amount: "$6,840.00" },
        { label: "Friday Night Rush", amount: "$7,920.00" },
        { label: "★ Sunday Family Dinner Rush", amount: "$8,450.00", highlight: true },
        { label: "Weekend Late Night", amount: "$1,643.00" },
      ],
      transactions: [
        {
          txId: "#WKD-5021",
          date: "Sun Nov 08, 19:40",
          customer: "Dara & Family (6 Guests)",
          channel: "Table 12 (VIP Hall)",
          channelColor: "emerald",
          payment: "ABA KHQR",
          paymentIcon: "qr",
          gross: "$184.00",
          tax: "$18.40",
          discount: "-$10.00",
          net: "$192.40",
          status: "Settled",
        },
        {
          txId: "#WKD-4982",
          date: "Sat Nov 07, 20:15",
          customer: "Sarah Connor (VIP)",
          channel: "Table 4 (Dine-In)",
          channelColor: "emerald",
          payment: "Visa Card",
          paymentIcon: "card",
          gross: "$112.00",
          tax: "$11.20",
          discount: "$0.00",
          net: "$123.20",
          status: "Settled",
        },
      ],
    },
    orders: {
      totalOrders: "740 Orders",
      growth: "+22% vs weekdays",
      fulfillmentRate: "98.0%",
      deliveredCount: "725 Delivered",
      cancelledCount: "15 Cancelled",
      avgPrepTime: "14.4 min",
      turnover: "46.0 min",
      turnoverTurns: "2.9 turns/table",
      stations: [
        { name: "Station A: Grill & Burgers", completed: 265, time: "12.0 min", onTimeRate: "98.5% on-time", tone: "emerald" },
        { name: "Station B: Woodfire Pizza", completed: 225, time: "16.2 min", onTimeRate: "95.5% on-time", tone: "amber" },
        { name: "Station C: Wok & Asian", completed: 250, time: "13.4 min", onTimeRate: "98.8% on-time", tone: "emerald" },
      ],
      cancellations: [
        { reason: "Weekend Peak Kitchen Delay", count: 8, pct: 53.3, barColor: "bg-red-500" },
        { reason: "Out of Stock Ingredient", count: 7, pct: 46.7, barColor: "bg-amber-500" },
      ],
      auditTrail: [
        {
          orderId: "#TB-WKD-91",
          date: "Sun Nov 08, 19:35",
          customer: "Dara & Family",
          channel: "Table 12 (VIP Hall)",
          items: "Seafood Hotpot Set, 2x Margherita",
          prepTime: "16.0 min",
          prepColor: "amber",
          station: "Station B & C",
          status: "Delivered",
          statusColor: "emerald",
        },
      ],
    },
    inventory: {
      activeDishes: "48 Items",
      categories: "6 Categories",
      stockAssetValue: "$18,200.00",
      lowStockCount: 3,
      wastageRate: "1.8%",
      wastageDelta: "Weekend family platters peak",
      ingredients: [
        { name: "Wagyu Beef Patties (A5 Grade)", category: "Butcher / Proteins", currentStock: "14 pcs", minThreshold: "30 pcs", status: "Critical Low", estimatedCost: "$180.00" },
        { name: "Fresh Salmon Fillets (Sashimi)", category: "Seafood / Raw Bar", currentStock: "4.5 kg", minThreshold: "12.0 kg", status: "Critical Low", estimatedCost: "$120.00" },
        { name: "Mozzarella di Bufala", category: "Dairy & Cheeses", currentStock: "8.0 kg", minThreshold: "18.0 kg", status: "Low Stock", estimatedCost: "$95.00" },
      ],
    },
    customers: {
      totalDiners: "2,150 Diners",
      growth: "Weekend high-spend families",
      repeatRate: "69.5%",
      clv: "$210.00",
      csat: "4.9 / 5.0",
      reviewsCount: "840 Weekend Reviews",
      sentiment: { taste: "98%", staff: "99%", speed: "91%", packaging: "97%" },
      topDiners: [
        {
          name: "Michael Chang",
          email: "michael.chang@tech.io",
          tier: "Platinum VIP",
          orders: 19,
          spend: "$610.00",
          favoriteDish: "Dry-Aged Ribeye Steak",
          rewardLabel: "Gift $15 Off",
          toastMsg: "Weekend VIP voucher sent to Michael Chang!",
        },
        {
          name: "Sarah Connor",
          email: "sarah.c@sky.net",
          tier: "Platinum VIP",
          orders: 15,
          spend: "$440.00",
          favoriteDish: "Neapolitan Margherita",
          rewardLabel: "Gift $15 Off",
          toastMsg: "Weekend VIP invitation sent to Sarah Connor!",
        },
      ],
    },
  },
};

export function getPeriodReportData(
  period: PeriodKey,
  customStart: string,
  customEnd: string
): PeriodReportData {
  if (period !== "custom") {
    return DATA_BY_PERIOD[period];
  }

  // Compute day span for custom date range
  const start = new Date(customStart);
  const end = new Date(customEnd);
  const diffTime = Math.max(1, Math.ceil(Math.abs(end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1);
  const days = Number.isFinite(diffTime) ? diffTime : 10;

  const dailyGross = 1428.5;
  const grossVal = dailyGross * days;
  const netVal = grossVal * 0.7;
  const taxVal = grossVal * 0.1;
  const orderCount = Math.round(44 * days);
  const fmt = (n: number) =>
    "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const base = DATA_BY_PERIOD.week;
  return {
    ...base,
    periodLabel: `Custom Range (${customStart} to ${customEnd} · ${days} days)`,
    badges: {
      sales: `${fmt(grossVal)} (${days}d)`,
      orders: `${orderCount.toLocaleString()} Orders`,
      inventory: "3 Low Stock",
      customers: `${orderCount.toLocaleString()} Diners`,
    },
    sales: {
      ...base.sales,
      gross: fmt(grossVal),
      grossGrowth: `+12.1%`,
      grossSub: `${days}-day custom window`,
      netProfit: fmt(netVal),
      tax: fmt(taxVal),
      ordersNormalized: `${orderCount.toLocaleString()} Orders Normalized`,
      cogs: {
        raw: `-${fmt(grossVal * 0.22)}`,
        rawPct: "22.0%",
        spoilage: `-${fmt(grossVal * 0.015)}`,
        spoilagePct: "1.5%",
        packaging: `-${fmt(grossVal * 0.03)}`,
        packagingPct: "3.0%",
        commissions: `-${fmt(grossVal * 0.034)}`,
        commissionsPct: "3.4%",
        utilities: `-${fmt(grossVal * 0.001)}`,
        utilitiesPct: "0.1%",
      },
      payments: {
        khqr: { amount: fmt(grossVal * 0.38), pct: 38 },
        cards: { amount: fmt(grossVal * 0.36), pct: 36 },
        cash: { amount: fmt(grossVal * 0.18), pct: 18 },
        wallets: { amount: fmt(grossVal * 0.08), pct: 8 },
      },
      transactions: base.sales.transactions.map((t, i) => ({
        ...t,
        date: i === 0 ? customEnd : customStart,
      })),
    },
    orders: {
      ...base.orders,
      totalOrders: `${orderCount.toLocaleString()} Orders`,
      deliveredCount: `${Math.round(orderCount * 0.985).toLocaleString()} Delivered`,
      cancelledCount: `${Math.max(1, orderCount - Math.round(orderCount * 0.985))} Cancelled`,
      auditTrail: base.orders.auditTrail.map((o, i) => ({
        ...o,
        date: i === 0 ? customEnd : customStart,
      })),
    },
    customers: {
      ...base.customers,
      totalDiners: `${orderCount.toLocaleString()} Diners`,
    },
  };
}

