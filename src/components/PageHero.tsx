interface PageHeroProps {
  title: string;
  description: string;
  image?: string;
}

export default function PageHero({ title, description, image }: PageHeroProps) {
  return (
    <section className="relative h-[50vh] min-h-[400px] flex items-center bg-navy-900 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={image ? { backgroundImage: `url(${image})` } : undefined}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/75 to-navy-900/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-900/30 to-transparent" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white mb-4 max-w-3xl text-balance">
          {title}
        </h1>
        <p className="text-navy-200 text-lg sm:text-xl max-w-2xl text-pretty">
          {description}
        </p>
      </div>
    </section>
  );
}