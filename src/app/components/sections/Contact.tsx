import Link from "next/link"

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-white py-24 px-6"
    >
      <div className="max-w-4xl mx-auto text-center">

        {/* TÍTULO */}
        <h2 className="text-3xl md:text-4xl font-semibold text-[#111]">
          Trabajemos juntos
        </h2>

        {/* TEXTO */}
        <p className="mt-6 text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
          Si buscas un sitio web que no solo se vea bien, sino que genere resultados,
          estoy listo para ayudarte a construirlo.
        </p>

        {/* BOTONES */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">

          {/* WHATSAPP */}
          <Link
            href="https://wa.me/573126127202" // cambia por tu número
            target="_blank"
            className="bg-[#0B1F2A] text-white px-8 py-4 rounded-full text-sm hover:opacity-90 transition"
          >
            Escribirme por WhatsApp
          </Link>

          {/* EMAIL */}
          <Link
            href="mailto:baironalfonsosandovalnino@gmail.com"
            className="border border-[#0B1F2A] text-[#0B1F2A] px-8 py-4 rounded-full text-sm 
                       hover:bg-[#0B1F2A] hover:text-white transition-all duration-300"
          >
            Enviar correo
          </Link>

        </div>

        {/* EXTRA */}
        <p className="mt-8 text-sm text-gray-400">
          Respondo en menos de 24 horas.
        </p>

      </div>
    </section>
  )
}