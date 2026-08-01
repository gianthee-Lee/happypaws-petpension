import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SplashScreen from "@/components/SplashScreen";

export const metadata = {
  title: "HAPPY PAWS PENSION | 반려견 동반 프라이빗 펜션",
  description: "목줄 없이 자유로운 프라이빗 마당, 반려견 전용 목욕시설을 갖춘 애견동반 펜션 해피포즈펜션. 대형견도 추가요금 없이 동반 가능합니다.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <SplashScreen />
        <Header />
        <main style={{ minHeight: "calc(100vh - 80px - 200px)" }}>
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
