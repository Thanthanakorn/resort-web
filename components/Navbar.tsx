'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

const navLinks = [
  { href: '/', label: 'หน้าแรก' },
  { href: '/rooms', label: 'ห้องพัก' },
  { href: '/about', label: 'เกี่ยวกับเรา' },
  { href: '/contact', label: 'ติดต่อเรา' }
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur shadow-sm">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold text-resort-primary">
          <span className="rounded-full bg-resort-secondary px-3 py-1 text-sm text-resort-dark">บ้านเกื้อ</span>
          <span>บ่อกุ้งรีสอร์ต</span>
        </Link>
        <button
          className="rounded-md p-2 text-resort-primary transition-colors hover:bg-resort-secondary/40 focus:outline-none focus:ring-2 focus:ring-resort-primary md:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          {isOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
        </button>
        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                pathname === link.href ? 'text-resort-primary' : 'text-resort-dark/70 hover:text-resort-primary'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="tel:+66987654321"
            className="rounded-full bg-resort-primary px-5 py-2 text-sm font-semibold text-white shadow hover:bg-resort-dark"
          >
            โทรเลย
          </Link>
        </div>
      </nav>
      {isOpen && (
        <div className="md:hidden">
          <div className="space-y-1 bg-white px-6 pb-4 pt-2 shadow-inner">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  pathname === link.href ? 'bg-resort-secondary/70 text-resort-dark' : 'text-resort-dark hover:bg-resort-secondary/40'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="tel:+66987654321"
              className="block rounded-full bg-resort-primary px-5 py-2 text-center text-sm font-semibold text-white shadow hover:bg-resort-dark"
            >
              โทรเลย
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
