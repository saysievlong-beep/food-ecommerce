"use client";

import React, { useState, useMemo, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import {
  Flame,
  Pizza,
  Utensils,
  Users,
  Search,
  CheckCircle2,
  Clock,
  Plus,
  Send,
  ArrowRightLeft,
  Coffee,
  Sparkles,
  AlertCircle,
  TrendingUp,
  X,
  Phone,
  Mail,
  ChefHat,
  Timer,
} from "lucide-react";

export type StationId = "station-a" | "station-b" | "station-c";

export interface ActiveStaffMember {
  id: string;
  name: string;
  stationId: StationId;
  role: string;
  subZone: string;
  shift: string;
  clockedInAt: string;
  status: "Active" | "On Break";
  activeTicketsCount: number;
  completedOrdersCount: number;
  avgTicketMinutes: number;
  phone: string;
  avatarUrl: string;
  specialty: string;
}

const INITIAL_ACTIVE_STAFF: ActiveStaffMember[] = [
  // ── Station A: Grill & Burgers ──
  {
    id: "stf-1",
    name: "Somnang Keo",
    stationId: "station-a",
    role: "Head Grill Master",
    subZone: "Chargrill & Wagyu Flat Top",
    shift: "11:00 AM – 09:00 PM",
    clockedInAt: "10:52 AM",
    status: "Active",
    activeTicketsCount: 4,
    completedOrdersCount: 38,
    avgTicketMinutes: 6.8,
    phone: "+855 77 112 334",
    avatarUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=140&q=80",
    specialty: "A5 Wagyu Striploin & Truffle Burger Glaze",
  },
  {
    id: "stf-2",
    name: "David Miller",
    stationId: "station-a",
    role: "Senior Line Cook",
    subZone: "Double Smash Station",
    shift: "11:30 AM – 08:30 PM",
    clockedInAt: "11:15 AM",
    status: "Active",
    activeTicketsCount: 3,
    completedOrdersCount: 29,
    avgTicketMinutes: 5.9,
    phone: "+855 12 778 441",
    avatarUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=140&q=80",
    specialty: "Classic Cheeseburgers & Patty Melts",
  },
  {
    id: "stf-3",
    name: "Sreyroth Phan",
    stationId: "station-a",
    role: "Prep & Bun Toasting Cook",
    subZone: "Brioche Bun Bench",
    shift: "10:30 AM – 07:30 PM",
    clockedInAt: "10:24 AM",
    status: "Active",
    activeTicketsCount: 3,
    completedOrdersCount: 44,
    avgTicketMinutes: 4.2,
    phone: "+855 93 445 119",
    avatarUrl:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=140&q=80",
    specialty: "Artisan Brioche Caramelization",
  },
  {
    id: "stf-4",
    name: "Bopha Chea",
    stationId: "station-a",
    role: "Fryer & Sides Specialist",
    subZone: "Double-Dip Fryers #1 & #2",
    shift: "01:00 PM – 09:30 PM",
    clockedInAt: "12:55 PM",
    status: "Active",
    activeTicketsCount: 2,
    completedOrdersCount: 24,
    avgTicketMinutes: 4.8,
    phone: "+855 88 332 990",
    avatarUrl:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=140&q=80",
    specialty: "Truffle Parmesan Fries & Onion Rings",
  },

  // ── Station B: Woodfire Pizza ──
  {
    id: "stf-5",
    name: "Marco Rossi",
    stationId: "station-b",
    role: "Executive Pizza Chef",
    subZone: "450°C Stone Hearth Oven",
    shift: "11:00 AM – 10:00 PM",
    clockedInAt: "10:45 AM",
    status: "Active",
    activeTicketsCount: 3,
    completedOrdersCount: 42,
    avgTicketMinutes: 7.2,
    phone: "+855 92 443 211",
    avatarUrl:
      "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=140&q=80",
    specialty: "Neapolitan Sourdough Fermentation & Peel Dispatch",
  },
  {
    id: "stf-6",
    name: "Vanna Chhay",
    stationId: "station-b",
    role: "Dough & Sauce Artisan",
    subZone: "Granite Prep Slab B",
    shift: "11:30 AM – 08:30 PM",
    clockedInAt: "11:20 AM",
    status: "Active",
    activeTicketsCount: 3,
    completedOrdersCount: 35,
    avgTicketMinutes: 5.4,
    phone: "+855 10 778 899",
    avatarUrl:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=140&q=80",
    specialty: "San Marzano D.O.P. Base & Crust Stretching",
  },
  {
    id: "stf-7",
    name: "Sophea Vorn",
    stationId: "station-b",
    role: "Topping & Mozzarella Finisher",
    subZone: "Chilled Topping Rail B",
    shift: "12:00 PM – 09:00 PM",
    clockedInAt: "11:50 AM",
    status: "Active",
    activeTicketsCount: 2,
    completedOrdersCount: 31,
    avgTicketMinutes: 5.1,
    phone: "+855 16 990 412",
    avatarUrl:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=140&q=80",
    specialty: "Buffalo Mozzarella & Burrata Finishing",
  },

  // ── Station C: Wok & Asian ──
  {
    id: "stf-8",
    name: "Kenji Sato",
    stationId: "station-c",
    role: "Master Wok Chef",
    subZone: "High-Flame Jet Burner #1",
    shift: "11:00 AM – 10:30 PM",
    clockedInAt: "10:38 AM",
    status: "Active",
    activeTicketsCount: 5,
    completedOrdersCount: 52,
    avgTicketMinutes: 5.6,
    phone: "+855 15 882 109",
    avatarUrl:
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=140&q=80",
    specialty: "High-Heat Wok Hei & Sichuan Mala Toss",
  },
  {
    id: "stf-9",
    name: "Piseth Chan",
    stationId: "station-c",
    role: "Noodle & Broth Specialist",
    subZone: "Noodle Boiler & Broth Pots",
    shift: "11:30 AM – 09:00 PM",
    clockedInAt: "11:10 AM",
    status: "Active",
    activeTicketsCount: 4,
    completedOrdersCount: 39,
    avgTicketMinutes: 4.7,
    phone: "+855 98 440 321",
    avatarUrl:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=140&q=80",
    specialty: "Collagen Pork Bone Broth & Hand-Pulled Ramen",
  },
  {
    id: "stf-10",
    name: "Sreyneang Heng",
    stationId: "station-c",
    role: "Dim Sum & Steamer Lead",
    subZone: "Tiered Bamboo Steamers",
    shift: "10:30 AM – 08:00 PM",
    clockedInAt: "10:20 AM",
    status: "Active",
    activeTicketsCount: 3,
    completedOrdersCount: 46,
    avgTicketMinutes: 6.0,
    phone: "+855 85 220 994",
    avatarUrl:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=140&q=80",
    specialty: "Xiao Long Bao & Har Gow Steaming",
  },
  {
    id: "stf-11",
    name: "Linda Kravitz",
    stationId: "station-c",
    role: "Line Prep & Sauce Assembler",
    subZone: "Mise en Place Station C",
    shift: "01:00 PM – 10:00 PM",
    clockedInAt: "12:50 PM",
    status: "Active",
    activeTicketsCount: 2,
    completedOrdersCount: 28,
    avgTicketMinutes: 4.5,
    phone: "+855 70 334 112",
    avatarUrl:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=140&q=80",
    specialty: "Sichuan Chili Oil & Sweet Soy Reductions",
  },
];

interface StationTabProps {
  onSelectOrder?: (order: any) => void;
}

export default function StationTab({ onSelectOrder }: StationTabProps) {
  const { user } = useAuth();
  const isKitchenStaff = (user?.role ?? "").toLowerCase().includes("kitchen");

  const [selectedStation, setSelectedStation] = useState<StationId>("station-a");
  const [staffList, setStaffList] = useState<ActiveStaffMember[]>(INITIAL_ACTIVE_STAFF);
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isCheckInModalOpen, setIsCheckInModalOpen] = useState(false);

  useEffect(() => {
    if (!isCheckInModalOpen) return;
    const origBody = document.body.style.overflow;
    const origHtml = document.documentElement.style.overflow;
    const origPadding = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = origBody;
      document.documentElement.style.overflow = origHtml;
      document.body.style.paddingRight = origPadding;
    };
  }, [isCheckInModalOpen]);
  const [newStaffName, setNewStaffName] = useState("");
  const [newStaffRole, setNewStaffRole] = useState("Line Cook");
  const [newStaffZone, setNewStaffZone] = useState("");

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  const stations = [
    {
      id: "station-a" as StationId,
      name: "Kitchen Station A: Grill & Burgers",
      shortName: "Grill & Burgers",
      activeLabel: "12 Active",
      statusLabel: "Operational",
      statusColor: "emerald",
      icon: Flame,
      bg: "bg-emerald-50",
      border: "border-emerald-200/80",
      text: "text-emerald-900",
      activeText: "text-emerald-800",
      statusText: "text-emerald-600",
      hover: "hover:border-emerald-300",
      activeBorder: "border-emerald-500 ring-2 ring-emerald-400/30 bg-emerald-100/70 shadow-md",
      bar: "bg-emerald-500",
      activeBadge: "bg-emerald-600 text-white",
      description: "Chargrill, wagyu patties, brioche toasters & deep fryers",
    },
    {
      id: "station-b" as StationId,
      name: "Kitchen Station B: Woodfire Pizza",
      shortName: "Woodfire Pizza",
      activeLabel: "8 Active",
      statusLabel: "Operational",
      statusColor: "blue",
      icon: Pizza,
      bg: "bg-blue-50",
      border: "border-blue-200/80",
      text: "text-blue-900",
      activeText: "text-blue-800",
      statusText: "text-blue-600",
      hover: "hover:border-blue-300",
      activeBorder: "border-blue-500 ring-2 ring-blue-400/30 bg-blue-100/70 shadow-md",
      bar: "bg-blue-500",
      activeBadge: "bg-blue-600 text-white",
      description: "450°C stone oven, hand-stretched dough & mozzarella prep",
    },
    {
      id: "station-c" as StationId,
      name: "Kitchen Station C: Wok & Asian",
      shortName: "Wok & Asian",
      activeLabel: "14 Active",
      statusLabel: "Peak Volume",
      statusColor: "purple",
      icon: Utensils,
      bg: "bg-purple-50",
      border: "border-purple-200/80",
      text: "text-purple-900",
      activeText: "text-purple-800",
      statusText: "text-purple-600",
      hover: "hover:border-purple-300",
      activeBorder: "border-purple-500 ring-2 ring-purple-400/30 bg-purple-100/70 shadow-md",
      bar: "bg-purple-500",
      activeBadge: "bg-purple-600 text-white",
      description: "High-flame jet woks, hand-pulled noodles & dumpling steamers",
    },
  ];

  const currentStationInfo = stations.find((s) => s.id === selectedStation) || stations[0];

  // Active staff filtered by selected station & search query
  const filteredStaff = useMemo(() => {
    return staffList.filter((s) => {
      if (s.stationId !== selectedStation) return false;
      if (roleFilter !== "all" && !s.role.toLowerCase().includes(roleFilter.toLowerCase())) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        return (
          s.name.toLowerCase().includes(q) ||
          s.role.toLowerCase().includes(q) ||
          s.subZone.toLowerCase().includes(q) ||
          s.specialty.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [staffList, selectedStation, roleFilter, searchQuery]);

  const handlePingStaff = (name: string, stationTitle: string) => {
    showToast(`🔔 Ping broadcast sent to ${name}'s station terminal (${stationTitle}).`);
  };

  const handleToggleBreak = (staffId: string) => {
    setStaffList((prev) =>
      prev.map((s) => {
        if (s.id === staffId) {
          const nextStatus = s.status === "Active" ? "On Break" : "Active";
          showToast(`${s.name} status updated to: ${nextStatus}`);
          return { ...s, status: nextStatus };
        }
        return s;
      })
    );
  };

  const handleReassignStation = (staffId: string, targetStation: StationId) => {
    const targetName = stations.find((st) => st.id === targetStation)?.name || "Station";
    setStaffList((prev) =>
      prev.map((s) => {
        if (s.id === staffId) {
          showToast(`Transferred ${s.name} to ${targetName}`);
          return { ...s, stationId: targetStation };
        }
        return s;
      })
    );
  };

  const handleCheckInNewStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStaffName.trim()) return;

    const newMember: ActiveStaffMember = {
      id: `stf-${Date.now()}`,
      name: newStaffName.trim(),
      stationId: selectedStation,
      role: newStaffRole,
      subZone: newStaffZone.trim() || "General Line Assembly",
      shift: "Just Clocked In",
      clockedInAt: "Just now",
      status: "Active",
      activeTicketsCount: 1,
      completedOrdersCount: 0,
      avgTicketMinutes: 5.0,
      phone: "+855 12 000 111",
      avatarUrl: `https://images.unsplash.com/photo-${1500000000000 + (staffList.length % 5)}?auto=format&fit=crop&w=140&q=80`,
      specialty: "Line Service & Ticket Completion",
    };

    setStaffList([newMember, ...staffList]);
    setNewStaffName("");
    setNewStaffZone("");
    setIsCheckInModalOpen(false);
    showToast(`Checked in ${newMember.name} to ${currentStationInfo.name}`);
  };

  return (
    <div className="space-y-5">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl text-xs font-bold flex items-center gap-2.5 border border-slate-700 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
          <button
            onClick={() => setToastMessage(null)}
            className="ml-2 text-slate-400 hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Dispatch Header Box */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <ChefHat className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold text-gray-900">
                Kitchen Workstations &amp; Cook Shifts
              </h3>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                Live Kitchen
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-1.5">
              Live kitchen cooking stations, line cooks on duty, active shifts, and order ticket queues in real time.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {!isKitchenStaff && (
            <button
              onClick={() => setIsCheckInModalOpen(true)}
              className="py-2.5 px-3.5 rounded-xl bg-[#05a363] hover:bg-emerald-700 text-white text-xs font-bold transition-all shadow-xs flex items-center gap-2 cursor-pointer active:scale-95 touch-manipulation"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Check In Staff</span>
            </button>
            )}
          </div>
        </div>

        {/* ── 3 INTERACTIVE STATION CARDS (From User Screenshot) ── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5">
          {stations.map((st) => {
            const Icon = st.icon;
            const isSelected = selectedStation === st.id;
            const stationStaff = staffList.filter((s) => s.stationId === st.id);
            const activeOnDutyCount = stationStaff.filter((s) => s.status === "Active").length;

            return (
              <div
                key={st.id}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                onClick={() => {
                  setSelectedStation(st.id);
                  showToast(`Selected ${st.name} — viewing active crew`);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedStation(st.id);
                    showToast(`Selected ${st.name} — viewing active crew`);
                  }
                }}
                className={`p-4 rounded-2xl border transition-all duration-200 relative overflow-hidden group cursor-pointer select-none touch-manipulation hover:-translate-y-1 hover:shadow-md active:scale-[0.97] active:brightness-95 ${
                  isSelected
                    ? `${st.activeBorder} ${st.text}`
                    : `${st.bg} ${st.border} ${st.text} ${st.hover}`
                }`}
              >
                {/* Header row */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider block">
                    {st.name}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {isSelected && (
                      <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full shadow-xs ${st.activeBadge}`}>
                        Selected
                      </span>
                    )}
                    <Icon className="w-4 h-4 opacity-75 group-hover:scale-110 transition-transform" />
                  </div>
                </div>

                {/* Big count */}
                <div className="flex items-baseline justify-between mt-1">
                  <div className={`text-2xl font-black ${st.activeText}`}>
                    {st.activeLabel}
                  </div>
                  <div className="text-[11px] font-semibold opacity-75">
                    {activeOnDutyCount} cooks on line
                  </div>
                </div>

                {/* Status dot */}
                <div className="flex items-center justify-between mt-1">
                  <span className={`text-[11px] ${st.statusText} font-semibold inline-flex items-center gap-1`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse inline-block" />
                    {st.statusLabel}
                  </span>
                  <span className="text-[10px] font-medium opacity-60">
                    Touch to view crew
                  </span>
                </div>

                {/* Active People Avatar Stack on the Card */}
                <div className="mt-3 pt-2.5 border-t border-black/5 flex items-center justify-between">
                  <div className="flex items-center -space-x-2 overflow-hidden">
                    {stationStaff.slice(0, 4).map((member) => (
                      <img
                        key={member.id}
                        src={member.avatarUrl}
                        alt={member.name}
                        title={`${member.name} (${member.role})`}
                        className="inline-block w-6 h-6 rounded-full ring-2 ring-white object-cover shadow-2xs"
                      />
                    ))}
                    {stationStaff.length > 4 && (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white text-[9px] font-black text-gray-700 ring-2 ring-white shadow-2xs">
                        +{stationStaff.length - 4}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] font-bold text-gray-600">
                    Lead: {stationStaff[0]?.name.split(" ")[0] || "Chef"}
                  </span>
                </div>

                {/* Bottom colored indicator bar */}
                <div
                  className={`absolute bottom-0 left-0 right-0 h-1 ${st.bar} transition-transform origin-left ${
                    isSelected ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* ── SECTION: SHOW PEOPLE WHO ARE ACTIVE AT THE STATION ── */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-xs space-y-4">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100">
          <div>
            <div className="flex items-center gap-2">
              <ChefHat className="w-4 h-4 text-emerald-600" />
              <h4 className="text-sm font-black text-gray-900">
                Active Crew on Duty • {currentStationInfo.name}
              </h4>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-100 text-emerald-800">
                {filteredStaff.filter((s) => s.status === "Active").length} Online
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Line cooks, station leads, and expeditors assigned to this workstation right now.
            </p>
          </div>

          {/* Quick Search & Filters */}
          <div className="flex items-center gap-2 flex-wrap">
            <div className="relative min-w-[170px]">
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search active staff..."
                className="w-full pl-8 pr-3 py-2 text-xs rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:border-emerald-500 transition-all"
              />
            </div>

            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="py-2 px-3 text-xs font-semibold rounded-xl border border-gray-200 bg-gray-50 text-gray-700 cursor-pointer focus:outline-none"
            >
              <option value="all">All Roles</option>
              <option value="Lead">Station Leads</option>
              <option value="Cook">Line Cooks</option>
              <option value="Prep">Prep &amp; Sides</option>
            </select>
          </div>
        </div>

        {/* Active Staff Grid Cards */}
        {filteredStaff.length === 0 ? (
          <div className="text-center py-10 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
            <Users className="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <p className="text-xs font-bold text-gray-600">No active crew found matching query</p>
            <p className="text-[11px] text-gray-400 mt-1">Try resetting your search filter or check in new staff.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filteredStaff.map((person) => {
              const isOnBreak = person.status === "On Break";

              return (
                <div
                  key={person.id}
                  className={`p-4 rounded-2xl border transition-all duration-150 hover:shadow-md bg-white ${
                    isOnBreak
                      ? "border-amber-200 bg-amber-50/20"
                      : "border-gray-100 hover:border-emerald-200"
                  }`}
                >
                  {/* Top row: Avatar + Name + Online Dot */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="relative shrink-0">
                        <img
                          src={person.avatarUrl}
                          alt={person.name}
                          className="w-11 h-11 rounded-xl object-cover ring-2 ring-gray-100"
                        />
                        <span
                          className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-white ${
                            isOnBreak ? "bg-amber-500" : "bg-emerald-500 animate-pulse"
                          }`}
                          title={person.status}
                        />
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h5 className="text-xs font-bold text-gray-900 truncate">
                            {person.name}
                          </h5>
                        </div>
                        <p className="text-[11px] font-semibold text-emerald-700 truncate">
                          {person.role}
                        </p>
                        <p className="text-[10px] text-gray-400 truncate">
                          📍 {person.subZone}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full shrink-0 ${
                        isOnBreak
                          ? "bg-amber-100 text-amber-800"
                          : "bg-emerald-100 text-emerald-800"
                      }`}
                    >
                      {person.status}
                    </span>
                  </div>

                  {/* Specialty Tag */}
                  <div className="mt-3 pt-2.5 border-t border-gray-100">
                    <p className="text-[11px] text-gray-600 line-clamp-1">
                      <span className="font-bold text-gray-700">Specialty:</span> {person.specialty}
                    </p>
                  </div>

                  {/* Metrics Bar: Tickets Active / Completed / Avg Speed */}
                  <div className="grid grid-cols-3 gap-1.5 bg-gray-50 rounded-xl p-2 mt-2.5 text-center text-gray-700">
                    <div>
                      <div className="text-[10px] text-gray-400 font-bold uppercase">Working</div>
                      <div className="text-xs font-black text-emerald-700">
                        {person.activeTicketsCount} items
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-gray-400 font-bold uppercase">Dispatched</div>
                      <div className="text-xs font-black text-gray-900">
                        {person.completedOrdersCount} done
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-gray-400 font-bold uppercase">Avg Ticket</div>
                      <div className="text-xs font-black text-gray-900">
                        {person.avgTicketMinutes}m
                      </div>
                    </div>
                  </div>

                  {/* Shift Time Info */}
                  <div className="mt-2.5 flex items-center justify-between text-[10px] text-gray-400">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-gray-400" />
                      Shift: {person.shift}
                    </span>
                    <span className="font-semibold text-gray-600">
                      In: {person.clockedInAt}
                    </span>
                  </div>

                    {/* Quick Action Buttons */}
                  <div className="mt-3 pt-2.5 border-t border-gray-100 flex items-center justify-between gap-1.5">
                    {/* Ping Station Terminal */}
                    <button
                      onClick={() => handlePingStaff(person.name, currentStationInfo.shortName)}
                      className="flex-1 py-1.5 px-2 rounded-lg bg-gray-100 hover:bg-emerald-50 hover:text-emerald-700 text-gray-700 text-[10px] font-bold transition-all flex items-center justify-center gap-1 cursor-pointer active:scale-95 touch-manipulation"
                      title="Send ping to terminal"
                    >
                      <Send className="w-2.5 h-2.5" />
                      <span>Ping</span>
                    </button>

                    {/* Toggle Break — only Operations / Owner */}
                    {!isKitchenStaff && (
                    <button
                      onClick={() => handleToggleBreak(person.id)}
                      className={`py-1.5 px-2.5 rounded-lg text-[10px] font-bold transition-all flex items-center gap-1 cursor-pointer active:scale-95 touch-manipulation ${
                        isOnBreak
                          ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                          : "bg-amber-50 text-amber-700 hover:bg-amber-100"
                      }`}
                      title="Toggle on-duty / on-break status"
                    >
                      <Coffee className="w-2.5 h-2.5" />
                      <span>{isOnBreak ? "Resume" : "Break"}</span>
                    </button>
                    )}

                    {/* Quick Reassign Station — only Operations / Owner */}
                    {!isKitchenStaff && (
                    <div className="relative group">
                      <button
                        className="py-1.5 px-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-[10px] font-bold transition-all flex items-center gap-1 cursor-pointer"
                        title="Transfer to another station"
                      >
                        <ArrowRightLeft className="w-2.5 h-2.5" />
                        <span>Move</span>
                      </button>

                      <div className="absolute right-0 bottom-full mb-1 w-44 bg-white border border-gray-200 rounded-xl shadow-xl py-1 z-20 hidden group-hover:block text-left">
                        <div className="px-2.5 py-1 text-[9px] font-bold text-gray-400 uppercase tracking-wider">
                          Reassign Station:
                        </div>
                        {stations.map((st) => (
                          <button
                            key={st.id}
                            disabled={st.id === person.stationId}
                            onClick={() => handleReassignStation(person.id, st.id)}
                            className={`w-full px-2.5 py-1.5 text-xs text-left font-medium flex items-center justify-between hover:bg-gray-50 cursor-pointer ${
                              st.id === person.stationId
                                ? "opacity-40 cursor-not-allowed text-gray-400"
                                : "text-gray-800"
                            }`}
                          >
                            <span>{st.shortName}</span>
                            {st.id === person.stationId && (
                              <span className="text-[9px] text-emerald-600 font-bold">Current</span>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── CHECK IN STAFF MODAL ── */}
      {isCheckInModalOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsCheckInModalOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs overscroll-contain overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gray-100 animate-in fade-in zoom-in-95 duration-150 overscroll-contain my-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <ChefHat className="w-5 h-5 text-emerald-600" />
                <h4 className="text-sm font-black text-gray-900">
                  Check In Staff Member
                </h4>
              </div>
              <button
                onClick={() => setIsCheckInModalOpen(false)}
                className="w-7 h-7 rounded-xl hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCheckInNewStaff} className="space-y-4 mt-4">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">
                  Cook / Staff Full Name
                </label>
                <input
                  type="text"
                  required
                  value={newStaffName}
                  onChange={(e) => setNewStaffName(e.target.value)}
                  placeholder="e.g. Sokha Nguon"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:border-emerald-500 bg-gray-50 focus:bg-white"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">
                  Target Station
                </label>
                <select
                  value={selectedStation}
                  onChange={(e) => setSelectedStation(e.target.value as StationId)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-emerald-500 bg-gray-50"
                >
                  {stations.map((st) => (
                    <option key={st.id} value={st.id}>
                      {st.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">
                  Station Role
                </label>
                <select
                  value={newStaffRole}
                  onChange={(e) => setNewStaffRole(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold focus:outline-none focus:border-emerald-500 bg-gray-50"
                >
                  <option value="Lead Cook">Station Lead Cook</option>
                  <option value="Senior Line Cook">Senior Line Cook</option>
                  <option value="Line Cook">Line Cook</option>
                  <option value="Prep & Assembly Cook">Prep &amp; Assembly Cook</option>
                  <option value="Fryer Specialist">Fryer &amp; Sides Specialist</option>
                  <option value="Expeditor">Kitchen Expeditor</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">
                  Sub-Zone / Bench
                </label>
                <input
                  type="text"
                  value={newStaffZone}
                  onChange={(e) => setNewStaffZone(e.target.value)}
                  placeholder="e.g. Line Station #3 / Prep Counter"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs font-medium focus:outline-none focus:border-emerald-500 bg-gray-50 focus:bg-white"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsCheckInModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-bold text-gray-600 hover:bg-gray-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#05a363] hover:bg-emerald-700 text-xs font-bold text-white shadow-xs cursor-pointer active:scale-95"
                >
                  Clock In &amp; Assign
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
