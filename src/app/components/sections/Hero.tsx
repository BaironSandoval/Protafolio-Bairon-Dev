import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-[#F5F5F5] min-h-screen flex items-center pt-24 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* TEXTO */}
        <div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight text-[#111]">
            Construyo experiencias web que convierten visitas en clientes.
          </h1>

          <p className="mt-6 text-gray-500 max-w-lg text-lg">
            Desarrollo sitios rápidos, intuitivos y altamente responsivos,
            diseñados estratégicamente para generar resultados reales.
          </p>

          {/* CTA */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link
              href="#projects"
              className="bg-[#0B1F2A] text-white px-6 py-3 rounded-full text-sm hover:opacity-90 transition text-center"
            >
              Ver proyectos
            </Link>

            <Link
              href="#contact"
              className="px-6 py-3 rounded-full text-sm border border-gray-500 text-gray-500 
             hover:border-[#0B1F2A] hover:text-[#0B1F2A] transition-all duration-300 text-center"
            >
              Contactarme
            </Link>
          </div>
        </div>

        {/* IMAGEN */}
        <div className="flex justify-center md:justify-end">
          <div className="relative w-[280px] h-[280px] md:w-[350px] md:h-[350px]">
            {/* fondo suave */}
            <div className="absolute inset-0 bg-gradient-to-tr from-gray-200 to-gray-100 rounded-full" />

            {/* imagen */}
            <Image
              src="/hero/profile.jpg" // cambia por tu imagen
              alt="Perfil"
              fill
              className="object-cover rounded-full grayscale"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
