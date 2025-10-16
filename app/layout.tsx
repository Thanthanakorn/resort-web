import type { Metadata } from 'next';
import { Prompt } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const prompt = Prompt({
  subsets: ['thai'],
  weight: ['300', '400', '500', '600', '700']
});

export const metadata: Metadata = {
  title: 'บ้านเกื้อบ่อกุ้ง | รีสอร์ตธรรมชาติ',
  description:
    'บ้านเกื้อบ่อกุ้ง รีสอร์ตครอบครัวบรรยากาศอบอุ่น ท่ามกลางธรรมชาติสีเขียวใกล้บ่อกุ้ง',
  icons: {
    icon: '/favicon.ico'
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={prompt.className}>
      <body className="flex min-h-screen flex-col bg-gradient-to-br from-resort-accent via-white to-resort-secondary/40">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
