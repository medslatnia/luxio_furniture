import "./globals.css";
import { poppins } from "../fonts";
import Navbar from "../components/layout/Navbar.jsx";
import { CartProvider } from "../components/layout/CartContext.jsx";
import Footer from "../components/layout/Footer.jsx";

export const metadata = {
  title: "Luxio",
  description: "Luxurious furniture",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        {/* Wrap everything in CartProvider */}
        <CartProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
