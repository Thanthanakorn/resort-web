import Link from 'next/link';
import RoomCard from '@/components/RoomCard';

const rooms = [
  {
    title: 'บ้านไม้ริมบ่อ',
    price: 'เริ่มต้น 2,800 บาท/คืน',
    imageUrl: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80',
    description:
      'บ้านพักส่วนตัวริมน้ำพร้อมระเบียงชมวิวบ่อกุ้ง เหมาะสำหรับครอบครัวหรือกลุ่มเพื่อน 4-6 ท่าน',
    amenities: ['เตียงคิงไซส์', 'อ่างจากุซซี่', 'อาหารเช้า', 'จักรยานฟรี', 'Wi-Fi']
  },
  {
    title: 'วิลล่าสวนส้ม',
    price: 'เริ่มต้น 3,500 บาท/คืน',
    imageUrl: 'https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1200&q=80',
    description:
      'วิลล่าส่วนตัวในสวน พร้อมห้องนั่งเล่นกระจกบานใหญ่ รับแสงธรรมชาติเต็มที่ ให้บรรยากาศอบอุ่น',
    amenities: ['เตียงคิงไซส์', 'ห้องนั่งเล่น', 'ระเบียงส่วนตัว', 'อาหารเย็นซีฟู้ด', 'บริการรับส่ง']
  },
  {
    title: 'ห้องคราฟต์บ่อกุ้ง',
    price: 'เริ่มต้น 1,900 บาท/คืน',
    imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
    description:
      'ห้องพักดีไซน์โมเดิร์นผสมงานไม้ พร้อมมุมทำเวิร์กช็อปเล็กๆ ให้คุณได้เรียนรู้การทอเสื่อจากใบจาก',
    amenities: ['เตียงควีน', 'ชุดชงกาแฟ', 'Workshop ฟรี', 'อาหารเช้า', 'Wi-Fi']
  }
];

export default function RoomsPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 py-20">
      <header className="text-center">
        <h1 className="text-4xl font-semibold text-resort-primary">ห้องพักของเรา</h1>
        <p className="mt-4 text-resort-dark/80">
          คัดสรรพื้นที่พักผ่อนที่สะท้อนเสน่ห์ของบ้านเกื้อบ่อกุ้งทั้งความอบอุ่นและความเป็นธรรมชาติ
        </p>
      </header>
      <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-3">
        {rooms.map((room) => (
          <RoomCard
            key={room.title}
            {...room}
            actions={
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-resort-primary px-5 py-2 text-sm font-semibold text-white shadow hover:bg-resort-dark"
              >
                จองเลย
              </Link>
            }
          />
        ))}
      </div>
    </div>
  );
}
