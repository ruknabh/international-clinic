import "./globals.css";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-poppins",
});

export const metadata = {
  title: "SmileCare Dental Clinic | Expert Dental Care",
  description:
    "Expert dental care including cosmetic dentistry, dental implants, orthodontics, teeth whitening, and emergency dental services.",
  keywords: [
    "Dental Clinic",
    "Dentist",
    "Dental Implants",
    "Cosmetic Dentistry",
    "Orthodontics",
    "Teeth Whitening",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="font-sans antialiased bg-[#F8FBFF] text-[#0F172A]">
        {children}
      </body>
    </html>
  );
}