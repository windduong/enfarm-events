import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { TimelineFilterProvider } from "@/components/TimelineFilterContext";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

const manrope = Manrope({
  subsets: ["latin", "vietnamese"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: "Enfarm Events",
  description:
    "Cổng sự kiện nội bộ Enfarm — công tác, team activity và khoảnh khắc công ty.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body
        className={`${fraunces.variable} ${manrope.variable} antialiased`}
        style={{ fontFamily: "var(--font-body)" }}
      >
        <TimelineFilterProvider>
          <div className="page-shell">
            <SiteHeader />
            {children}
          </div>
        </TimelineFilterProvider>
      </body>
    </html>
  );
}
