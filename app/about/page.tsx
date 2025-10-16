import Image from 'next/image';

const storyImages = [
  {
    src: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
    alt: 'ครอบครัวดูแลบ่อกุ้ง'
  },
  {
    src: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80',
    alt: 'ธรรมชาติรอบรีสอร์ต'
  }
];

const timeline = [
  {
    year: '2538',
    title: 'บ่อกุ้งของพ่อ',
    description:
      'คุณพ่อเกื้อเริ่มต้นทำบ่อกุ้งเล็กๆ ริมคลอง พร้อมสร้างบ้านไม้สำหรับครอบครัวและญาติมิตรที่มาเยี่ยมเยียน'
  },
  {
    year: '2550',
    title: 'เปิดบ้านต้อนรับเพื่อน',
    description:
      'ด้วยความอบอุ่นและบรรยากาศธรรมชาติ เพื่อนๆ แนะนำให้เปิดเป็นที่พักเล็กๆ สำหรับคนที่อยากสัมผัสวิถีบ่อกุ้ง'
  },
  {
    year: '2565',
    title: 'บ้านเกื้อบ่อกุ้งรีสอร์ต',
    description:
      'เราปรับปรุงพื้นที่และออกแบบห้องพักใหม่ แต่ยังคงรักษาเรื่องราวของครอบครัวและบ่อกุ้งไว้ทุกอณู'
  }
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-16 px-4 py-20">
      <header className="space-y-4 text-center">
        <h1 className="text-4xl font-semibold text-resort-primary">เรื่องราวของเรา</h1>
        <p className="text-resort-dark/80">
          บ้านเกื้อบ่อกุ้งเกิดจากความตั้งใจของครอบครัวที่อยากแบ่งปันความสุขและความทรงจำจากบ่อกุ้งให้กับทุกคน
        </p>
      </header>
      <section className="grid gap-6 md:grid-cols-2">
        {storyImages.map((image) => (
          <div key={image.src} className="relative h-72 overflow-hidden rounded-3xl shadow-lg">
            <Image src={image.src} alt={image.alt} fill className="object-cover" />
          </div>
        ))}
      </section>
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-resort-primary">จากบ้านไม้สู่รีสอร์ตอบอุ่น</h2>
        <p className="text-sm leading-relaxed text-resort-dark/80">
          เราเติบโตมาท่ามกลางเสียงหัวเราะของครอบครัวและกลิ่นไอลมทะเลจากบ่อกุ้ง ทุกมุมของรีสอร์ตจึงถูกออกแบบให้เล่าเรื่องราวเหล่านั้น ทั้งห้องพักที่ใช้วัสดุธรรมชาติ สีเขียวและส้มอ่อนของสวนส้ม รวมถึงมุมกิจกรรมที่ให้ทุกคนได้สัมผัสประสบการณ์แบบชาวบ่อกุ้งจริงๆ
        </p>
        <p className="text-sm leading-relaxed text-resort-dark/80">
          เราเชื่อว่าการพักผ่อนที่แท้จริงคือการได้ชาร์จพลังใจและกลับไปพร้อมความทรงจำใหม่ๆ บ้านเกื้อบ่อกุ้งจึงมุ่งมั่นให้บริการด้วยหัวใจของครอบครัว ที่อยากให้ทุกคนรู้สึกเหมือนมาพักผ่อนที่บ้านญาติ
        </p>
      </section>
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-resort-primary">เส้นทางของบ้านเกื้อ</h2>
        <div className="space-y-4">
          {timeline.map((item) => (
            <div key={item.year} className="rounded-3xl bg-white/90 p-6 shadow">
              <div className="text-sm font-semibold text-resort-secondary">{item.year}</div>
              <h3 className="mt-2 text-xl font-semibold text-resort-primary">{item.title}</h3>
              <p className="mt-2 text-sm text-resort-dark/80">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
