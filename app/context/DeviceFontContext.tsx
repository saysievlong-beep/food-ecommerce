"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

export type DeviceType = "desktop" | "tablet" | "mobile" | "pos";
export type DeviceTemplate =
  | "auto"
  | "iphone"
  | "android"
  | "ipad"
  | "pos"
  | "desktop";

export type FontSizeScale = "compact" | "normal" | "comfortable" | "large";
export type FontFamilyOption =
  | "auto"
  | "plus-jakarta"
  | "inter"
  | "outfit"
  | "mono";

export interface DeviceInfo {
  type: DeviceType;
  effectiveType: DeviceType;
  template: DeviceTemplate;
  detectedTemplate: DeviceTemplate;
  modelName: string;
  os: string;
  browser: string;
  screenWidth: number;
  screenHeight: number;
  dpr: number;
  isTouch: boolean;
  orientation: "landscape" | "portrait";
  platformName: string;
  isApple: boolean;
  isAndroid: boolean;
}

interface DeviceFontContextType {
  device: DeviceInfo;
  fontSize: FontSizeScale;
  fontFamily: FontFamilyOption;
  deviceTemplate: DeviceTemplate;
  setFontSize: (size: FontSizeScale) => void;
  setFontFamily: (family: FontFamilyOption) => void;
  setDeviceTemplate: (template: DeviceTemplate) => void;
  resetToDefaults: () => void;
}

const STORAGE_KEY = "tastybyte_device_template_preferences_v2";

const TEMPLATE_FONT_MAP: Record<DeviceTemplate, string> = {
  auto:
    "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  iphone:
    "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Plus Jakarta Sans', sans-serif",
  android:
    "'Roboto', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
  ipad:
    "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Plus Jakarta Sans', sans-serif",
  pos:
    "'Space Mono', 'Courier Prime', monospace",
  desktop:
    "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
};

const FONT_FAMILY_MAP: Record<FontFamilyOption, string> = {
  auto: "",
  "plus-jakarta":
    "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  inter:
    "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  outfit:
    "'Outfit', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  mono:
    "'Space Mono', 'Courier Prime', monospace",
};

const FONT_SCALE_MAP: Record<FontSizeScale, string> = {
  compact: "0.92",
  normal: "1",
  comfortable: "1.08",
  large: "1.18",
};

const INITIAL_DEVICE_INFO: DeviceInfo = {
  type: "desktop",
  effectiveType: "desktop",
  template: "desktop",
  detectedTemplate: "desktop",
  modelName: "Desktop Workstation",
  os: "Detecting...",
  browser: "Browser",
  screenWidth: 1440,
  screenHeight: 900,
  dpr: 1,
  isTouch: false,
  orientation: "landscape",
  platformName: "Desktop Workstation",
  isApple: false,
  isAndroid: false,
};

function computeEffectiveType(
  template: DeviceTemplate,
  hardwareType: DeviceType
): DeviceType {
  if (template === "iphone" || template === "android") return "mobile";
  if (template === "ipad") return "tablet";
  if (template === "pos") return "pos";
  if (template === "desktop") return "desktop";
  return hardwareType;
}

function detectHardware(): Omit<DeviceInfo, "template" | "effectiveType"> {
  if (typeof window === "undefined") {
    return {
      type: "desktop",
      detectedTemplate: "desktop",
      modelName: "Desktop Workstation",
      os: "Desktop OS",
      browser: "Browser",
      screenWidth: 1440,
      screenHeight: 900,
      dpr: 1,
      isTouch: false,
      orientation: "landscape",
      platformName: "Desktop Workstation",
      isApple: false,
      isAndroid: false,
    };
  }

  const width = window.innerWidth;
  const height = window.innerHeight;
  const dpr = window.devicePixelRatio || 1;
  const ua = navigator.userAgent || "";
  const isTouch =
    "ontouchstart" in window ||
    navigator.maxTouchPoints > 0 ||
    (window.matchMedia && window.matchMedia("(pointer: coarse)").matches);

  const isApple = /iPhone|iPad|iPod|Macintosh|Mac OS X/.test(ua);
  const isAndroid = /Android/.test(ua);
  const isExplicitIPhone = /iPhone|iPod/.test(ua);
  const isExplicitIPad =
    /iPad/.test(ua) ||
    (ua.includes("Macintosh") && isTouch && width >= 640 && width <= 1024);

  let browser = "Web Browser";
  if (/Chrome/.test(ua) && !/Edg|OPR/.test(ua)) browser = "Google Chrome";
  else if (/Safari/.test(ua) && !/Chrome/.test(ua)) browser = "Apple Safari";
  else if (/Edg/.test(ua)) browser = "Microsoft Edge";
  else if (/Firefox/.test(ua)) browser = "Mozilla Firefox";
  else if (/OPR|Opera/.test(ua)) browser = "Opera";

  let type: DeviceType = "desktop";
  let detectedTemplate: DeviceTemplate = "desktop";
  let os = "Desktop OS";
  let modelName = "Desktop Workstation";
  let platformName = "Desktop Workstation";

  if (isExplicitIPhone || (width < 640 && isApple)) {
    type = "mobile";
    detectedTemplate = "iphone";
    os = "Apple iOS";
    modelName = "Apple iPhone (iOS Template)";
    platformName = "Apple iPhone";
  } else if (isAndroid && width < 640) {
    type = "mobile";
    detectedTemplate = "android";
    os = "Google Android";
    modelName = "Android Smartphone (Galaxy / Pixel)";
    platformName = "Android Phone";
  } else if (width < 640) {
    type = "mobile";
    detectedTemplate = isAndroid ? "android" : "iphone";
    os = isAndroid ? "Google Android" : "Apple iOS (Mobile)";
    modelName = isAndroid
      ? "Android Smartphone (Galaxy / Pixel)"
      : "Apple iPhone (iOS Template)";
    platformName = isAndroid ? "Android Phone" : "Apple iPhone";
  } else if (isExplicitIPad || (width >= 640 && width <= 1024)) {
    type = "tablet";
    detectedTemplate = "ipad";
    os = isApple ? "Apple iPadOS" : "Tablet OS";
    modelName = isApple ? "Apple iPad Pro / Air" : "Android Tablet";
    platformName = isApple ? "Apple iPad" : "Android Tablet";
  } else if (isTouch && width > 1024) {
    type = "pos";
    detectedTemplate = "pos";
    os = "POS Touch Terminal";
    modelName = "POS Kitchen / Cashier Kiosk";
    platformName = "POS Terminal";
  } else {
    type = "desktop";
    detectedTemplate = "desktop";
    if (/Macintosh|Mac OS X/.test(ua)) {
      os = "Apple macOS";
      modelName = "Apple MacBook / iMac";
      platformName = "MacBook Pro";
    } else if (/Windows/.test(ua)) {
      os = "Microsoft Windows";
      modelName = "Windows PC Workstation";
      platformName = "Windows Workstation";
    } else if (/Linux/.test(ua)) {
      os = "Linux Terminal";
      modelName = "Linux Workstation";
      platformName = "Linux PC";
    }
  }

  const orientation: "landscape" | "portrait" =
    width >= height ? "landscape" : "portrait";

  return {
    type,
    detectedTemplate,
    modelName,
    os,
    browser,
    screenWidth: width,
    screenHeight: height,
    dpr,
    isTouch,
    orientation,
    platformName,
    isApple,
    isAndroid,
  };
}

const DeviceFontContext = createContext<DeviceFontContextType | undefined>(
  undefined
);

export function DeviceFontProvider({ children }: { children: ReactNode }) {
  const [device, setDevice] = useState<DeviceInfo>(INITIAL_DEVICE_INFO);
  const [fontSize, setFontSizeState] = useState<FontSizeScale>("normal");
  const [fontFamily, setFontFamilyState] = useState<FontFamilyOption>("auto");
  const [deviceTemplate, setDeviceTemplateState] = useState<DeviceTemplate>("auto");
  const [mounted, setMounted] = useState(false);

  // 1. Initial mount effect: runs strictly ONCE on mount without circular dependencies
  useEffect(() => {
    setMounted(true);
    const hw = detectHardware();

    let savedTemplate: DeviceTemplate = "auto";
    let savedFontSize: FontSizeScale = "normal";
    let savedFontFamily: FontFamilyOption = "auto";

    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed.fontSize) savedFontSize = parsed.fontSize;
        if (parsed.fontFamily) savedFontFamily = parsed.fontFamily;
        if (parsed.deviceTemplate) savedTemplate = parsed.deviceTemplate;
      }
    } catch {
      // ignore
    }

    setFontSizeState(savedFontSize);
    setFontFamilyState(savedFontFamily);
    setDeviceTemplateState(savedTemplate);

    const effectiveTpl =
      savedTemplate === "auto" ? hw.detectedTemplate : savedTemplate;
    const effectiveTyp = computeEffectiveType(effectiveTpl, hw.type);

    setDevice({
      ...hw,
      template: effectiveTpl,
      effectiveType: effectiveTyp,
    });
  }, []); // Run ONLY once on mount

  // 2. Window resize & orientation listener
  useEffect(() => {
    if (!mounted) return;

    const handleResize = () => {
      const hw = detectHardware();
      setDevice((prev) => {
        const effectiveTpl =
          deviceTemplate === "auto" ? hw.detectedTemplate : deviceTemplate;
        const effectiveTyp = computeEffectiveType(effectiveTpl, hw.type);
        return {
          ...hw,
          template: effectiveTpl,
          effectiveType: effectiveTyp,
        };
      });
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("orientationchange", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("orientationchange", handleResize);
    };
  }, [mounted, deviceTemplate]);

  // 3. Update DOM attributes & localStorage when user settings change
  useEffect(() => {
    if (!mounted || typeof document === "undefined") return;

    const root = document.documentElement;
    const effectiveTemplate = device.template;

    const familyCSS =
      fontFamily === "auto"
        ? TEMPLATE_FONT_MAP[effectiveTemplate] || TEMPLATE_FONT_MAP.desktop
        : FONT_FAMILY_MAP[fontFamily] || FONT_FAMILY_MAP["plus-jakarta"];

    root.style.setProperty("--font-primary", familyCSS);

    let scaleCSS = FONT_SCALE_MAP[fontSize] || "1";
    if (effectiveTemplate === "pos" && fontSize === "normal") {
      scaleCSS = "1.06";
    } else if (
      (effectiveTemplate === "iphone" || effectiveTemplate === "android") &&
      fontSize === "normal"
    ) {
      scaleCSS = "0.98";
    }
    root.style.setProperty("--admin-font-scale", scaleCSS);

    root.setAttribute("data-device-template", effectiveTemplate);
    root.setAttribute("data-device-type", device.effectiveType);
    root.setAttribute("data-font-size", fontSize);
    root.setAttribute("data-font-family", fontFamily);

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          fontSize,
          fontFamily,
          deviceTemplate,
        })
      );
    } catch {
      // ignore
    }
  }, [
    mounted,
    fontSize,
    fontFamily,
    deviceTemplate,
    device.template,
    device.effectiveType,
  ]);

  const setFontSize = (size: FontSizeScale) => {
    setFontSizeState(size);
  };

  const setFontFamily = (family: FontFamilyOption) => {
    setFontFamilyState(family);
  };

  const setDeviceTemplate = (template: DeviceTemplate) => {
    setDeviceTemplateState(template);
    setDevice((prev) => {
      const effectiveTpl =
        template === "auto" ? prev.detectedTemplate : template;
      const effectiveTyp = computeEffectiveType(effectiveTpl, prev.type);
      return {
        ...prev,
        template: effectiveTpl,
        effectiveType: effectiveTyp,
      };
    });
  };

  const resetToDefaults = () => {
    const hw = detectHardware();
    setFontSizeState("normal");
    setFontFamilyState("auto");
    setDeviceTemplateState("auto");
    setDevice({
      ...hw,
      template: hw.detectedTemplate,
      effectiveType: hw.type,
    });
  };

  return (
    <DeviceFontContext.Provider
      value={{
        device,
        fontSize,
        fontFamily,
        deviceTemplate,
        setFontSize,
        setFontFamily,
        setDeviceTemplate,
        resetToDefaults,
      }}
    >
      {children}
    </DeviceFontContext.Provider>
  );
}

export function useDeviceFont() {
  const context = useContext(DeviceFontContext);
  if (!context) {
    throw new Error("useDeviceFont must be used within a DeviceFontProvider");
  }
  return context;
}
