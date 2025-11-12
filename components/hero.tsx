export function HeroSection() {
  return (
    <section className="py-20 md:py-32 px-6 max-w-7xl mx-auto">
      <div className="space-y-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-foreground tracking-tight text-balance">
          Portfolio Zustand
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed">
          Zustand state managment orqali ishlab chiqilgan proyektlarning
          to&lsquo;plami
        </p>
        <div className="pt-4">
          <div className="inline-flex gap-2 flex-wrap justify-center">
            <span className="px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium">
              Full Stack
            </span>
            <span className="px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium">
              UI/UX Design
            </span>
            <span className="px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium">
              Modern Web
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
