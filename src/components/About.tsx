type Props = {
  titulo: string;
  descripcion: string;
  highlights: string[];
};

function About({ titulo, descripcion, highlights }: Props) {
  return (
    <section id="sobre-mi" className="mx-auto w-full max-w-6xl px-6 pb-16">
      <div
        className="glow-card grid gap-8 rounded-3xl border border-white/40 bg-white/80 p-10 backdrop-blur md:grid-cols-[1.2fr_1fr]"
        data-aos="fade-up"
      >
        <div className="flex flex-col gap-4">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-500">
            Perfil
          </p>
          <h2 className="text-3xl font-semibold sm:text-4xl">{titulo}</h2>
          <p className="text-base text-slate-600">{descripcion}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-600">
          <p className="font-semibold text-slate-700">Highlights:</p>
          <ul className="mt-3 space-y-2">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
