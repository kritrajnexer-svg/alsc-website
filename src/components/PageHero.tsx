interface PageHeroProps {
  title: string;
  description: string;
  image?: string;
}

export default function PageHero({ title, description, image }: PageHeroProps) {
  return (
    <section className="relative pt-[calc(var(--nav-height)+2rem)] pb-16 min-h-[320px] flex items-center bg-navy-900 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={image ? { backgroundImage: `url(${image})`, filter: "saturate(1.1)" } : undefined}
      />
      <div className="hero-overlay absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-900/60 via-transparent to-navy-900/40" />
      <div className="relative container-wide z-10">
        <span className="inline-block w-10 h-1 bg-brand-teal rounded-full mb-6" />
        <h1 className="font-display text-display-lg text-white mb-4 max-w-3xl">
          {title}
        </h1>
        <p className="text-body-lg text-navy-200 max-w-2xl">
          {description}
        </p>
      </div>
    </section>
  );
}
