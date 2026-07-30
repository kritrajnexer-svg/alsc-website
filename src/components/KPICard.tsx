interface KPICardProps {
  end: number;
  suffix?: string;
  prefix?: string;
  label: string;
  description: string;
  icon: string;
}

const iconPaths: Record<string, React.ReactNode> = {
  flask: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104a.75.75 0 01.521.372l3.75 7.5A.75.75 0 0113.5 12.75H5.25c-.066 0-.13-.009-.193-.025M9.75 3.104v5.714c0 .597-.237 1.17-.659 1.591 0 0-1.003 1.006-3.091 3.091M14.54 19.059l3.75-7.5a.75.75 0 00-.271-1.028l-2.37-1.37a.75.75 0 00-1.023.277l-3.75 7.5" />
    </svg>
  ),
  clock: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  building: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
    </svg>
  ),
  beaker: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104a.75.75 0 01.521.372l3.75 7.5A.75.75 0 0113.5 12.75H5.25c-.066 0-.13-.009-.193-.025M9.75 3.104v5.714c0 .597-.237 1.17-.659 1.591 0 0-1.003 1.006-3.091 3.091M14.54 19.059l3.75-7.5a.75.75 0 00-.271-1.028l-2.37-1.37a.75.75 0 00-1.023.277l-3.75 7.5" />
    </svg>
  ),
};

export default function KPICard({ end, suffix = "", prefix = "", label, description, icon }: KPICardProps) {
  return (
    <div className="glass-card p-8 text-center group hover:shadow-glass-lg transition-shadow duration-500">
      <div className="w-16 h-16 mx-auto mb-5 bg-brand-teal/10 rounded-2xl flex items-center justify-center group-hover:bg-brand-teal/20 transition-colors duration-300">
        {iconPaths[icon] || null}
      </div>
      <div className="font-display font-bold text-3xl sm:text-4xl text-brand-teal counter-value mb-2">
        {prefix}<span data-target={end} />{suffix}
      </div>
      <h3 className="font-display font-semibold text-lg text-navy-900 mb-2">{label}</h3>
      <p className="text-navy-600 text-sm leading-relaxed">{description}</p>
    </div>
  );
}