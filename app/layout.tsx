import type { Metadata } from "next";
import localFont from "next/font/local";
import { Crimson_Text } from "next/font/google";
import "./globals.css";
import NavBar from "./components/NavBar/NavBar";
import Footer from "./components/Footer";

const brandonGrotesque = localFont({
  src: [
    { path: "./fonts/brandon-grotesque-font-family/HvDTrial_Brandon_Grotesque_thin-BF64a625c9034b9.otf", weight: "100", style: "normal" },
    { path: "./fonts/brandon-grotesque-font-family/HvDTrial_Brandon_Grotesque_thin_italic-BF64a625c918a96.otf", weight: "100", style: "italic" },
    { path: "./fonts/brandon-grotesque-font-family/HvDTrial_Brandon_Grotesque_light-BF64a625c93e709.otf", weight: "300", style: "normal" },
    { path: "./fonts/brandon-grotesque-font-family/HvDTrial_Brandon_Grotesque_light_italic-BF64a625c93ac64.otf", weight: "300", style: "italic" },
    { path: "./fonts/brandon-grotesque-font-family/HvDTrial_Brandon_Grotesque_regular-BF64a625c9311e1.otf", weight: "400", style: "normal" },
    { path: "./fonts/brandon-grotesque-font-family/HvDTrial_Brandon_Grotesque_regular_italic-BF64a625c94445e.otf", weight: "400", style: "italic" },
    { path: "./fonts/brandon-grotesque-font-family/HvDTrial_Brandon_Grotesque_medium-BF64a625c84a521.otf", weight: "500", style: "normal" },
    { path: "./fonts/brandon-grotesque-font-family/HvDTrial_Brandon_Grotesque_medium_italic-BF64a625c928c55.otf", weight: "500", style: "italic" },
    { path: "./fonts/brandon-grotesque-font-family/HvDTrial_Brandon_Grotesque_bold-BF64a625c9151d5.otf", weight: "700", style: "normal" },
    { path: "./fonts/brandon-grotesque-font-family/HvDTrial_Brandon_Grotesque_bold_italic-BF64a625c93b0ce.otf", weight: "700", style: "italic" },
    { path: "./fonts/brandon-grotesque-font-family/HvDTrial_Brandon_Grotesque_black-BF64a625c944b08.otf", weight: "900", style: "normal" },
    { path: "./fonts/brandon-grotesque-font-family/HvDTrial_Brandon_Grotesque_black_italic-BF64a625c93406c.otf", weight: "900", style: "italic" },
  ],
  variable: "--font-brandon-grotesque",
  display: "swap",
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
      className={`${brandonGrotesque.variable} ${crimsonText.variable} h-full antialiased`}
    >


      <body className="min-h-full flex flex-col font-sans">
        <NavBar />
        {children}
        <Footer />
      </body>
    </html>



  );
}
