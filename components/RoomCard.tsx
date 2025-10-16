import Image from 'next/image';
import { ReactNode } from 'react';

export type RoomCardProps = {
  title: string;
  price: string;
  imageUrl: string;
  description: string;
  amenities: string[];
  actions?: ReactNode;
};

export default function RoomCard({
  title,
  price,
  imageUrl,
  description,
  amenities,
  actions
}: RoomCardProps) {
  return (
    <article className="overflow-hidden rounded-3xl bg-white shadow-lg transition-transform hover:-translate-y-1">
      <div className="relative h-56 w-full">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority
        />
      </div>
      <div className="space-y-4 px-6 py-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-semibold text-resort-primary">{title}</h3>
          <span className="rounded-full bg-resort-secondary px-4 py-1 text-sm font-medium text-resort-dark">
            {price}
          </span>
        </div>
        <p className="text-sm text-resort-dark/80">{description}</p>
        <ul className="flex flex-wrap gap-2 text-xs text-resort-dark/70">
          {amenities.map((item) => (
            <li key={item} className="rounded-full bg-resort-accent px-3 py-1">
              {item}
            </li>
          ))}
        </ul>
        {actions}
      </div>
    </article>
  );
}
