import "./tokens.css";
import "./globals.css";
import Header from "@/components/Header";
export const metadata = {
  title: { default: "Yaehan Chung Portfolio", template: "%s | YAEHANCHUNG" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
