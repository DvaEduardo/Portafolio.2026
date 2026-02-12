type Hero = {
  titulo: string;
  rol: string;
  descripcion: string;
};

type Contacto = {
  correo: string;
  ubicacion: string;
  linkedin: string;
  github: string;
  telefono: string;
  whatsApp: string;
};

type Props = {
  hero: Hero;
  contacto: Contacto;
  tecnologias: string[];
};

function Header({ hero, contacto, tecnologias }: Props) {
  return (
    <header className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 pb-20 pt-16">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="flex flex-1 flex-col gap-3" data-aos="fade-right">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-500">
            Portafolio
          </p>
          <h1 className="text-4xl font-semibold leading-tight sm:text-6xl">
            <span className="text-gradient">{hero.titulo}</span>
            <br />
            {hero.rol}
          </h1>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
            <p className="max-w-2xl text-base text-slate-600 sm:text-lg">
              {hero.descripcion}
            </p>
            <div
              className="glow-card flex w-full flex-col gap-4 rounded-3xl border border-white/40 bg-white/70 p-6 backdrop-blur sm:w-[320px]"
              data-aos="fade-left"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500">
                Contacto
              </p>
              <div className="text-sm text-slate-700">
                <p>Correo: {contacto.correo}</p>
                <p>Ubicación: {contacto.ubicacion}</p>
                <p>LinkedIn: {contacto.linkedin}</p>
                <p>GitHub: {contacto.github}</p>
                <p>WhatsApp: {contacto.whatsApp}</p>
                <p>Teléfono: {contacto.telefono}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="flex flex-wrap gap-3 text-sm font-medium text-slate-700"
        data-aos="fade-up"
      >
        {tecnologias.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-slate-200 bg-white/70 px-4 py-2 shadow-sm"
          >
            {tech}
          </span>
        ))}
      </div>
    </header>
  );
}

export default Header;
