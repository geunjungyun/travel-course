import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "여행 코스 추천",
  description: "취향에 맞춘 일자별 여행 코스를 추천해 주는 서비스",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col break-keep">{children}</body>
    </html>
  );
}
