import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AlfredOS",
  description: "Asistente personal móvil",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "AlfredOS",
  },
  icons: {
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#0b0d10",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className="h-full antialiased dark">
      <body className="min-h-full bg-[#0b0d10] text-[#f3f4f6] flex flex-col">
        {children}
      </body>
    </html>
  );
}
