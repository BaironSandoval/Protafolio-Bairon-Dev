export default function About() {
  return (
    <section
      id="about"
      className="bg-white py-24 px-6"
    >
      <div className="max-w-5xl mx-auto">

        {/* TÍTULO */}
        <h2 className="text-3xl md:text-4xl font-semibold text-[#111]">
          Sobre mí
        </h2>

        {/* CONTENIDO */}
        <div className="mt-10 grid md:grid-cols-2 gap-10 text-gray-600 leading-relaxed">

          {/* COLUMNA 1 */}
          <div>
            <p>
              Soy desarrollador web enfocado en crear experiencias digitales que no solo se ven bien, sino que cumplen un propósito: convertir.
            </p>

            <p className="mt-6">
              Me especializo en construir sitios rápidos, intuitivos y altamente responsivos, cuidando cada detalle para lograr soluciones sólidas y bien estructuradas.
            </p>
          </div>

          {/* COLUMNA 2 */}
          <div>
            <p>
              Mi forma de aprender es profunda. Analizo, pruebo y entiendo cada parte del proceso para mejorar continuamente lo que hago.
            </p>

            <p className="mt-6">
              Además, disfruto compartir lo que aprendo. Enseñar me permite reforzar mis conocimientos y generar impacto en otros que están creciendo en este camino.
            </p>
          </div>
        </div>

        {/* FRASE DIFERENCIADORA */}
        <div className="mt-16 border-l-4 border-[#0B1F2A] pl-6">
          <p className="text-xl text-[#111] font-medium">
            No solo desarrollo sitios web, construyo soluciones pensadas para generar resultados reales.
          </p>
        </div>
      </div>
    </section>
  )
}