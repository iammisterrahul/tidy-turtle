import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/navbar";
import { objectivity, gothic,times } from "./fonts";

export const metadata: Metadata = {
  title: "The Tidy Turtle",
  description: "Professional cleaning services for homes and businesses. Reliable, efficient, and eco-friendly solutions tailored to your needs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${objectivity.variable} ${gothic.variable} ${times.variable}`}>
      <head>
        <link rel="icon" href="/logo.png" />
      </head>
      <body
        className={`antialiased font-objectivity relative`}
      >
        <div className="absolute">
        <Navbar />
        </div>
        <div className="absolute top-0 w-full">
          <div className="relative">
            <section className="top-0">
              {children}
            </section>
          </div>
        </div>
      </body>
    </html>
  );
}
