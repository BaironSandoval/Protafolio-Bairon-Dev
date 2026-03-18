import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-[#0B1F2A] text-white py-16 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10">

        {/* MARCA */}
        <div>
          <h3 className="text-xl font-semibold">
            BaironDev
          </h3>
          <p className="mt-4 text-gray-400 text-sm leading-relaxed max-w-sm">
            Desarrollo sitios web rápidos, intuitivos y enfocados en generar resultados reales.
          </p>
        </div>

        {/* NAVEGACIÓN */}
        <div>
          <h4 className="text-sm font-medium text-gray-300">
            Navegación
          </h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li><Link href="#about" className="text-gray-400 hover:text-white transition">Sobre mí</Link></li>
            <li><Link href="#projects" className="text-gray-400 hover:text-white transition">Proyectos</Link></li>
            <li><Link href="#teaching" className="text-gray-400 hover:text-white transition">Enseñanza</Link></li>
            <li><Link href="#contact" className="text-gray-400 hover:text-white transition">Contacto</Link></li>
          </ul>
        </div>

        {/* CONTACTO */}
        <div>
          <h4 className="text-sm font-medium text-gray-300">
            Contacto
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-gray-400">
            <li>
              <a
                href="mailto:tuemail@gmail.com"
                className="hover:text-white transition"
              >
                baironalfonsosandovalnino@gmail.com
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/573126127202"
                target="_blank"
                className="hover:text-white transition"
              >
                WhatsApp
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* LINEA */}
      <div className="mt-12 border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} BaironDev — Todos los derechos reservados
      </div>
    </footer>
  )
}