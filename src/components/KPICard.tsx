import AnimatedCounter from "./AnimatedCounter";

interface KPICardProps {
  end: number;
  suffix?: string;
  prefix?: string;
  label: string;
  description: string;
  icon: React.ReactNode;
}

export default function KPICard({ end, suffix = "", prefix = "", label, description, icon }: KPICardProps) {
  return (
    <div className="bg-white border border-outline-variant rounded-lg p-lg group hover:border-secondary transition-all duration-300 hover:shadow-card-hover hover:-translate-y-0.5">
      <div className="w-12 h-12 mb-md bg-secondary-container flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-all duration-300">
        {icon}
      </div>
      <div className="font-display font-bold text-display-md text-secondary counter-value mb-base font-mono">
        <AnimatedCounter end={end} suffix={suffix} prefix={prefix} />
      </div>
      <h3 className="font-display font-semibold text-body-base text-primary mb-1.5">{label}</h3>
      <p className="text-on-surface-variant text-body-sm leading-relaxed">{description}</p>
    </div>
  );
}
