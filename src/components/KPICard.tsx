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
    <div className="glass-card p-8 text-center group hover:shadow-card-hover transition-all duration-500 hover:-translate-y-0.5">
      <div className="w-14 h-14 mx-auto mb-5 bg-brand-teal/10 rounded-2xl flex items-center justify-center text-brand-teal group-hover:bg-brand-teal group-hover:text-white transition-all duration-300 group-hover:scale-110">
        {icon}
      </div>
      <div className="font-display font-bold text-display-md text-brand-teal counter-value mb-2">
        <AnimatedCounter end={end} suffix={suffix} prefix={prefix} />
      </div>
      <h3 className="font-display font-semibold text-body-base text-navy-900 mb-1.5">{label}</h3>
      <p className="text-navy-500 text-body-sm leading-relaxed">{description}</p>
    </div>
  );
}
