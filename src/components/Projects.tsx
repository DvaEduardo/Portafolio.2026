type Proyecto = {
  nombre: string
  descripcion: string
  estado: string
}

type Props = {
  proyectos: Proyecto[]
}

function Projects({ proyectos }: Props) {
  return (
    <section id="proyectos" className="mx-auto w-full max-w-6xl px-6 pb-20">
      <div className="flex flex-col gap-6">
        <div data-aos="fade-right">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-500">
            Proyectos
          </p>
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Casos y productos
          </h2>
          <p className="text-base text-slate-600">
            Base lista para que agregues tus proyectos. Puedes reemplazar textos,
            links e imagenes cuando quieras.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {proyectos.map((proyecto) => (
            <article
              key={proyecto.nombre}
              className="glow-card flex flex-col justify-between rounded-3xl border border-white/40 bg-white/80 p-6 backdrop-blur"
              data-aos="fade-up"
            >
              <div>
                <h3 className="text-xl font-semibold">{proyecto.nombre}</h3>
                <p className="mt-3 text-sm text-slate-600">
                  {proyecto.descripcion}
                </p>
              </div>
              <span className="mt-6 inline-flex w-fit rounded-full bg-slate-900 px-3 py-1 text-xs uppercase tracking-[0.3em] text-white">
                {proyecto.estado}
              </span>
            </article>
          ))}
          <article
            className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white/50 p-6 text-center text-sm text-slate-500 backdrop-blur"
            data-aos="fade-up"
          >
            Agrega un nuevo proyecto aqui cuando lo necesites.
          </article>
        </div>
      </div>
    </section>
  )
}

export default Projects
