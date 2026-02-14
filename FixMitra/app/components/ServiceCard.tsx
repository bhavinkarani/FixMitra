import { cn } from "@/lib/utils";

interface ServiceCardProps {
  title: string;
  description: string;
  icon?: string;
  className?: string;
}

export function ServiceCard({ title, description, icon, className }: ServiceCardProps) {
  return (
    <div className={cn(
      "rounded-lg border border-orange-200 bg-gradient-to-br from-orange-50 to-amber-50 p-6 hover:shadow-lg hover:border-green-300 transition-all duration-300",
      className
    )}>
      {icon && <div className="mb-4 text-4xl">{icon}</div>}
      <h3 className="mb-2 text-xl font-semibold text-gray-900">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}
