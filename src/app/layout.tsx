import type { Metadata } from "next";
import { Comforter } from "next/font/google";
import "./globals.css";
const inter = Comforter({ subsets: ["latin"], weight:'400' });

export const metadata: Metadata = {
  title: "Home"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
