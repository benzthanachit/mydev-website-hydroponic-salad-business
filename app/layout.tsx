import type { Metadata } from "next";
import { Prompt } from "next/font/google";
import "./globals.css";

const prompt = Prompt({
  variable: "--font-prompt",
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Ao Luek Fresh Farm | อ่าวลึก เฟรช ฟาร์ม",
  description: "ฟาร์มผักสลัดไฮโดรโปนิกส์พรีเมียม สด สะอาด ปลอดสารพิษ ส่งตรงจากอ่าวลึก กระบี่",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className="scroll-smooth">
      <body className={`${prompt.variable} font-sans antialiased bg-white text-slate-900 selection:bg-emerald-200 selection:text-emerald-900`}>
        {children}
      </body>
    </html>
  );
}
