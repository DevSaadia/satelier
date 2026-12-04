import type { Metadata } from "next";
import { Crimson_Text, Montserrat } from "next/font/google";
import "./globals.css";
import NavBar from "./components/NavBar/NavBar";
import Footer from "./components/Footer";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const crimsonText = Crimson_Text({
  variable: "--font-crimson-text",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Satelier",
  description: "Photography and Film by Saadia Shahid",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (

    <html
      lang="en"
      className={`${montserrat.variable} ${crimsonText.variable} h-full antialiased`}
    >


      <body className="min-h-full flex flex-col font-sans">
        <NavBar />
        {children}
        <Footer />
      </body>
    </html>



  );
}
