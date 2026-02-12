type Conocimiento = {
  titulo: string
  items: string[]
}

type Props = {
  conocimientos: Conocimiento[]
  tecnologias: string[]
}

function Knowledge({ conocimientos, tecnologias }: Props) {
  return (
    <section id="conocimientos" className="mx-auto w-full max-w-6xl px-6">
      <div className="flex flex-col gap-6 pb-6">
        <div data-aos="fade-right">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-500">
            Conocimientos
          </p>
          <h2 className="text-3xl font-semibold sm:text-4xl">Lo que domino</h2>
          <div className="mt-4 flex flex-wrap gap-3 text-sm font-medium text-slate-700">
            {tecnologias.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-slate-200 bg-white/70 px-4 py-2 shadow-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {conocimientos.map((bloque) => (
            <div
              key={bloque.titulo}
              className="glow-card rounded-3xl border border-white/40 bg-white/80 p-6 backdrop-blur"
              data-aos="zoom-in"
            >
              <h3 className="text-xl font-semibold">{bloque.titulo}</h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {bloque.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Knowledge
