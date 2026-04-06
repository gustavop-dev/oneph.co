export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-6">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center py-24 text-center">
        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
          Hola, soy <span className="text-blue-600">oneph</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-gray-600">
          Desarrollador web apasionado por crear experiencias digitales.
          Construyo soluciones con Django, React y Next.js.
        </p>
        <div className="mt-10 flex gap-4">
          <a
            href="/blog"
            className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 transition-colors"
          >
            Ver Blog
          </a>
          <a
            href="#about"
            className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Sobre mí
          </a>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-16">
        <h2 className="text-3xl font-bold">Sobre mí</h2>
        <p className="mt-4 max-w-3xl text-gray-600 leading-relaxed">
          Soy desarrollador full-stack con experiencia en Python, Django,
          JavaScript, React y Next.js. Me gusta compartir lo que aprendo
          a través de mi blog y construir proyectos que resuelvan problemas reales.
        </p>
      </section>

      {/* Skills */}
      <section className="py-16">
        <h2 className="text-3xl font-bold">Tecnologías</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {["Python", "Django", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "PostgreSQL"].map(
            (skill) => (
              <div
                key={skill}
                className="rounded-lg border border-gray-200 px-4 py-3 text-center text-sm font-medium text-gray-700 hover:border-blue-300 hover:text-blue-600 transition-colors"
              >
                {skill}
              </div>
            )
          )}
        </div>
      </section>
    </div>
  );
}
