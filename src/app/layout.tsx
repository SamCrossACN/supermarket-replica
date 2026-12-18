import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import Modals from "@/components/Modals";
import Toast from "@/components/Toast";
import Analytics from "@/components/Analytics";

export const metadata: Metadata = {
  title: "Supermarket Demo – Groceries, Specials & Online Shopping",
  description: "Supermarket demo for presentation purposes only. Not affiliated with Demo.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <div className="demo-bar">Supermarket demo for presentation purposes only. Not affiliated with or endorsed by Demo. Do not enter real personal or payment details.</div>
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
          <Modals />
          <Toast />
          <Analytics />
        </StoreProvider>
      </body>
    </html>
  );
}
