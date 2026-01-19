import type { Metadata } from "next";
import { Inter, Fira_Code } from "next/font/google"; // Import fonts
import "./globals.css";

// 1. Configure the fonts
const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-inter" 
});

const firaCode = Fira_Code({ 
  subsets: ["latin"], 
  variable: "--font-fira-code" 
});

export const metadata: Metadata = {
  title: "Saravana Kumar | Portfolio",
  description: "Systems Engineer & Full Stack Developer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      {/* 2. Apply the font variables to the body */}
      <body className={`${inter.variable} ${firaCode.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}