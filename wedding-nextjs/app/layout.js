import "./globals.css";

export const metadata = {
  title: "شۆخی و سەفین — بانگهێشتنامەی ئاهەنگ",
  description: "بانگهێشتنامەی ئاهەنگی گواستنەوە و پاشتێلانەی شۆخی و سەفین",
  appleWebApp: { capable: true, statusBarStyle: "black-translucent" },
  other: { "mobile-web-app-capable": "yes" },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#2b0c16",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ckb" dir="rtl" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Aref+Ruqaa:wght@400;700&family=Amiri:wght@400;700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
