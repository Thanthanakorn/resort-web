import { EnvelopeIcon, PhoneIcon, ChatBubbleLeftRightIcon } from '@heroicons/react/24/outline';

const contacts = [
  {
    title: 'โทรศัพท์',
    value: '098-765-4321',
    href: 'tel:+66987654321',
    icon: PhoneIcon,
    description: 'สอบถามห้องพักหรือโปรโมชั่น โทรหาเราได้ทุกวัน 08:00-21:00 น.'
  },
  {
    title: 'LINE',
    value: '@bankuearesort',
    href: 'https://lin.ee/abcdef',
    icon: ChatBubbleLeftRightIcon,
    description: 'แชทคุยกับเราเพื่อขอข้อมูลเพิ่มเติมหรือส่งสลิปการจอง'
  },
  {
    title: 'Facebook',
    value: 'บ้านเกื้อบ่อกุ้งรีสอร์ต',
    href: 'https://facebook.com/bankueabokung',
    icon: EnvelopeIcon,
    description: 'ติดตามกิจกรรมและโปรโมชั่นพิเศษ พร้อมชมบรรยากาศล่าสุดในเพจของเรา'
  }
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-16 px-4 py-20">
      <header className="space-y-4 text-center">
        <h1 className="text-4xl font-semibold text-resort-primary">ติดต่อบ้านเกื้อบ่อกุ้ง</h1>
        <p className="text-resort-dark/80">
          เรายินดีช่วยเหลือทุกคำถาม ไม่ว่าจะเป็นการจองห้องพัก การจัดกิจกรรม หรือแผนที่การเดินทางมาหาเรา
        </p>
      </header>
      <section className="grid gap-6 md:grid-cols-3">
        {contacts.map(({ icon: Icon, ...contact }) => (
          <a
            key={contact.title}
            href={contact.href}
            className="flex flex-col gap-3 rounded-3xl bg-white/90 p-6 text-center shadow transition-transform hover:-translate-y-1"
            target={contact.href.startsWith('http') ? '_blank' : undefined}
            rel={contact.href.startsWith('http') ? 'noreferrer' : undefined}
          >
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-resort-secondary text-resort-dark">
              <Icon className="h-6 w-6" />
            </span>
            <div>
              <div className="text-lg font-semibold text-resort-primary">{contact.title}</div>
              <div className="text-sm font-medium text-resort-dark">{contact.value}</div>
              <p className="mt-2 text-xs leading-relaxed text-resort-dark/70">{contact.description}</p>
            </div>
          </a>
        ))}
      </section>
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold text-resort-primary">แผนที่มายังรีสอร์ต</h2>
        <div className="overflow-hidden rounded-3xl shadow-lg">
          <iframe
            title="แผนที่บ้านเกื้อบ่อกุ้ง"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.542516181216!2d100.2825!3d13.6824!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDQwJzU2LjciTiAxMDDCsDE2JzU3LjAiRQ!5e0!3m2!1sth!2sth!4v1688550000000!5m2!1sth!2sth"
            width="100%"
            height="400"
            loading="lazy"
            allowFullScreen
            className="min-h-[300px] w-full border-0"
          />
        </div>
      </section>
    </div>
  );
}
