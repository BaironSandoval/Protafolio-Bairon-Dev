export default function Teaching() {
  return (
    <section
      id="teaching"
      className="bg-[#F5F5F5] py-24 px-6"
    >
      <div className="max-w-5xl mx-auto text-center">

        {/* TÍTULO */}
        <h2 className="text-3xl md:text-4xl font-semibold text-[#111]">
          Enseñar es parte de mi proceso
        </h2>

        {/* DESCRIPCIÓN */}
        <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
          Comparto lo que aprendo porque enseñar me obliga a entender mejor.
          Cada concepto que explico lo convierto en algo claro, práctico y aplicable.
        </p>

        {/* BLOQUES */}
        <div className="mt-16 grid md:grid-cols-3 gap-8 text-left">

          {/* ITEM 1 */}
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-lg font-medium text-[#111]">
              Desarrollo web
            </h3>
            <p className="mt-4 text-gray-600 text-sm leading-relaxed">
              Explico conceptos de frontend y backend desde la práctica,
              enfocándome en cómo se aplican en proyectos reales.
            </p>
          </div>

          {/* ITEM 2 */}
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-lg font-medium text-[#111]">
              Pensamiento estructurado
            </h3>
            <p className="mt-4 text-gray-600 text-sm leading-relaxed">
              Enseño a entender problemas, descomponerlos y construir soluciones
              claras, escalables y bien organizadas.
            </p>
          </div>

          {/* ITEM 3 */}
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h3 className="text-lg font-medium text-[#111]">
              Mejora continua
            </h3>
            <p className="mt-4 text-gray-600 text-sm leading-relaxed">
              Comparto cómo analizo y mejoro lo que hago, enfocándome en detalles
              que marcan la diferencia en el resultado final.
            </p>
          </div>

        </div>

        {/* FRASE FINAL */}
        <div className="mt-16">
          <p className="text-xl text-[#111] font-medium">
            Enseñar no es solo compartir conocimiento, es una forma de construir mejor.
          </p>
        </div>

      </div>
    </section>
  )
}