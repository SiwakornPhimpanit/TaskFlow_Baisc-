import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TaskFlow — จัดการงานให้เป็นเรื่องง่าย",
  description: "เว็บแอปวางแผน ติดตาม และจัดการงานส่วนตัว",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="th"><body>{children}</body></html>;
}
