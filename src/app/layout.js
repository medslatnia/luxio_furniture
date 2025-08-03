import "./globals.css";
import { poppins } from "../fonts";
import Navbar from "../components/layout/Navbar.jsx";

export const metadata = {
  title: "Luxio",
  description: "Luxurious furniture",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
