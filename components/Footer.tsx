import Link from 'next/link';
import { PhoneIcon, MapPinIcon } from '@heroicons/react/24/outline';

export default function Footer() {
  return (
    <footer className="bg-resort-primary/95 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 md:flex-row md:justify-between">
        <div>
          <h2 className="text-xl font-semibold">บ้านเกื้อบ่อกุ้ง</h2>
          <p className="mt-2 max-w-sm text-sm text-white/80">
            รีสอร์ตครอบครัวในบรรยากาศสงบและอบอุ่น รายล้อมด้วยสีเขียวธรรมชาติและกลิ่นอายของบ่อกุ้ง
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold">ติดต่อเรา</h3>
          <ul className="mt-2 space-y-2 text-sm text-white/80">
            <li className="flex items-center gap-2">
              <PhoneIcon className="h-5 w-5" />
              <a href="tel:+66987654321">098-765-4321</a>
            </li>
            <li>
              <a href="https://lin.ee/abcdef" target="_blank" rel="noreferrer" className="hover:underline">
                LINE: @bankuearesort
              </a>
            </li>
            <li>
              <a href="https://facebook.com/bankueabokung" target="_blank" rel="noreferrer" className="hover:underline">
                Facebook: บ้านเกื้อบ่อกุ้งรีสอร์ต
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold">ที่อยู่</h3>
          <p className="mt-2 flex items-start gap-2 text-sm text-white/80">
            <MapPinIcon className="mt-1 h-5 w-5 flex-shrink-0" />
            <span>
              88/8 หมู่ 5 ตำบลริมบ่อ อำเภอเมือง จังหวัดสมุทรสาคร 74000
            </span>
          </p>
        </div>
      </div>
      <div className="bg-resort-dark/60 py-4 text-center text-xs text-white/70">
        © {new Date().getFullYear()} บ้านเกื้อบ่อกุ้งรีสอร์ต สงวนลิขสิทธิ์
      </div>
    </footer>
  );
}
