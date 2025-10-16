import Image from 'next/image';
import Link from 'next/link';

const heroImage =
  'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80';

const highlights = [
  {
    title: 'พักผ่อนท่ามกลางธรรมชาติ',
    description: 'อาคารไม้สีน้ำตาลอ่อนกลมกลืนกับสวนสีเขียว ให้ความรู้สึกอบอุ่นเหมือนอยู่บ้าน'
  },
  {
    title: 'อาหารทะเลสดจากบ่อ',
    description: 'วัตถุดิบคัดสรรสดใหม่จากบ่อกุ้งของครอบครัว ปรุงด้วยสูตรลับเฉพาะ'
  },
  {
    title: 'กิจกรรมใกล้ชิดท้องถิ่น',
    description: 'สัมผัสประสบการณ์การให้อาหารกุ้ง เรียนรู้ภูมิปัญญาชาวบ้าน และปั่นจักรยานชมวิว'
  }
];

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={heroImage}
            alt="บ้านเกื้อบ่อกุ้ง"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-resort-primary/80 via-resort-primary/60 to-resort-primary/30" />
        </div>
        <div className="relative mx-auto flex min-h-[75vh] max-w-6xl flex-col justify-center gap-6 px-4 py-24 text-white">
          <span className="inline-flex w-fit rounded-full bg-white/20 px-4 py-1 text-sm">รีสอร์ตครอบครัวในสวนสีเขียว</span>
          <h1 className="text-4xl font-semibold leading-snug md:text-6xl">
            บ้านเกื้อบ่อกุ้ง
            <br />
            พักผ่อนในโอบกอดธรรมชาติ
          </h1>
          <p className="max-w-2xl text-lg text-white/90">
            เติมความสุขให้กับวันพักผ่อนด้วยกลิ่นอายอบอุ่นของบ้านไม้และเสียงลมพัดจากต้นจาก ท่ามกลางบ่อกุ้งที่เป็นตำนานครอบครัวของเรา
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/rooms"
              className="rounded-full bg-resort-secondary px-8 py-3 text-sm font-semibold text-resort-dark shadow-lg hover:bg-white"
            >
              ดูห้องพัก
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-white/60 px-8 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              ติดต่อเรา
            </Link>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl space-y-10 px-4 py-20">
        <div className="text-center">
          <h2 className="text-3xl font-semibold text-resort-primary">ทำไมต้องเลือกบ้านเกื้อบ่อกุ้ง</h2>
          <p className="mt-3 text-resort-dark/80">
            พักผ่อนในรีสอร์ตที่ผสมผสานความอบอุ่นของบ้านกับธรรมชาติสีเขียวอย่างลงตัว
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {highlights.map((item) => (
            <div key={item.title} className="rounded-3xl bg-white/80 p-6 text-left shadow">
              <h3 className="text-xl font-semibold text-resort-primary">{item.title}</h3>
              <p className="mt-3 text-sm text-resort-dark/80">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
