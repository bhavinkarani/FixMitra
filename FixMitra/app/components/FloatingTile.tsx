import Link from "next/link";

interface FloatingTileProps {
  icon: string;
  title: string;
  description: string;
  href: string;
  className?: string;
}

export function FloatingTile({ icon, title, description, href, className = "" }: FloatingTileProps) {
  return (
    <Link href={href}>
      <div className={`group relative h-full rounded-xl bg-gradient-to-br from-white to-slate-50 p-8 border-2 border-teal-200 hover:border-teal-400 hover:border-teal-500 shadow-lg hover:shadow-2xl hover:shadow-teal-200 transition-all duration-300 transform hover:-translate-y-3 hover:scale-105 active:translate-y-1 active:scale-95 active:shadow-md cursor-pointer select-none ${className}`}>
        <div className="text-5xl mb-4 group-hover:scale-125 group-active:scale-95 transition-transform duration-300 transform group-hover:text-amber-600">{icon}</div>
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-teal-700 transition-colors">{title}</h3>
        <p className="text-gray-600 text-sm mb-4 min-h-[2.5rem]">{description}</p>
        <div className="inline-flex items-center gap-2 text-teal-700 font-semibold group-hover:text-amber-600 group-hover:underline group-hover:underline-offset-2 transition-all duration-300">
          Learn More →
        </div>
        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-teal-400 to-amber-400 opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
      </div>
    </Link>
  );
}
