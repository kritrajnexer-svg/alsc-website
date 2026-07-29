interface KPICardProps {
  end: number;
  suffix?: string;
  prefix?: string;
  label: string;
  description: string;
  icon: string;
}

export default function KPICard({ end, suffix = "", prefix = "", label, description, icon }: KPICardProps) {
  return (
    <div className="glass-card p-8 text-center group hover:shadow-glass-lg transition-shadow duration-500">
      <div className="w-16 h-16 mx-auto mb-5 bg-brand-teal/10 rounded-2xl flex items-center justify-center text-3xl group-hover:bg-brand-teal/20 transition-colors duration-300">
        {icon}
      </div>
      <div className="font-display font-bold text-3xl sm:text-4xl text-brand-teal counter-value mb-2">
        {prefix}<span data-target={end} />{suffix}
      </div>
      <h3 className="font-display font-semibold text-lg text-navy-900 mb-2">{label}</h3>
      <p className="text-navy-500 text-sm leading-relaxed">{description}</p>
    </div>
  );
}