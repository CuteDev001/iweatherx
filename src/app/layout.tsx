import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WeatherEx - Weather Forecast",
  description: "Modern weather application with detailed forecasts and air quality information",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
