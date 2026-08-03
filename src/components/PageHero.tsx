interface PageHeroProps {
  title: string;
  description: string;
  image?: string;
  kicker?: string;
}

export default function PageHero({ title, description, image, kicker = "Company Profile" }: PageHeroProps) {
  return (
    <section className="relative bg-primary-container text-on-primary pt-[calc(var(--nav-height)+2rem)] pb-16 min-h-[320px] flex items-center overflow-hidden">
      {image ? (
        <>
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${image})`, filter: "saturate(1.05) brightness(0.45)" }}
          />
          <div className="hero-overlay absolute inset-0" />
        </>
      ) : (
        <div className="absolute inset-0 technical-grid-dark opacity-40" />
      )}
      <div className="relative container-wide z-10">
        <span className="label-caps text-secondary-fixed tracking-widest block mb-base">
          {kicker}
        </span>
        <h1 className="font-display text-display-lg text-white mb-4 max-w-3xl">
          {title}
        </h1>
        <p className="text-body-lg text-primary-fixed max-w-2xl">
          {description}
        </p>
      </div>
    </section>
  );
}
