import type { Metadata } from "next";
import "flag-icons/css/flag-icons.min.css";
import "./globals.css";
import { AuthProvider } from "./context/AuthContext";
import { OrderProvider } from "./context/OrderContext";
import { LanguageProvider } from "./context/LanguageContext";
import { DeviceFontProvider } from "./context/DeviceFontContext";
import { AdminThemeProvider } from "./context/AdminThemeContext";
import FloatingOrderButton from "./components/FloatingOrderButton";

export const metadata: Metadata = {
  title: "TastyByte - Food & Ordering",
  description: "Delicious chef-crafted food and drinks delivered fresh to your door.",
  icons: {
    icon: "/image/logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <AdminThemeProvider>
          <DeviceFontProvider>
            <LanguageProvider>
              <AuthProvider>
                <OrderProvider>
                  {children}
                  <FloatingOrderButton />
                </OrderProvider>
              </AuthProvider>
            </LanguageProvider>
          </DeviceFontProvider>
        </AdminThemeProvider>
      </body>
    </html>
  );
}