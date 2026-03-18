import Image from "next/image"
import Link from "next/link"

const projects = [
  {
    title: "Sitio corporativo Apliquelandia + Catálogo",
    description:
      "Desarrollo de sitio corporativo con catálogo de productos, enfocado en mostrar de forma clara la oferta de la empresa. Optimicé la navegación y estructura para facilitar la exploración y mejorar la experiencia del usuario.",
    image: "/projects/apliquelandia.jpg",
    link: "https://apliquelandia-v2.vercel.app/",
  },
  {
    title: "Sitio web de agencia + Integración con Calendly",
    description:
      "Diseño y desarrollo de sitio web para agencia con enfoque en captación de clientes. Integré Calendly para agendamiento automático de diagnósticos, reduciendo fricción en el proceso de contacto.",
    image: "/projects/agencia.jpg",
    link: "https://www.bedigitallight.com/",
  },
  {
    title: "Landing de servicios técnicos - Intelcenter Tecnología",
    description:
      "Diseño y desarrollo de landing enfocada en la presentación de servicios técnicos. Estructuré el contenido para generar confianza y facilitar el contacto rápido, priorizando claridad y conversión.",
    image: "/projects/intelcenter.jpg",
    link: "https://servicetechnician.vercel.app/",
  },
]

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#0B1F2A] text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <h2 className="text-3xl md:text-4xl font-semibold">
          Proyectos
        </h2>

        <div className="mt-16 space-y-20">

          {projects.map((project, index) => (
            <div
              key={index}
              className="grid md:grid-cols-2 gap-10 items-center"
            >

              {/* IMAGEN */}
              <div className={`relative w-full h-[250px] md:h-[350px] ${index % 2 !== 0 ? "md:order-2" : ""}`}>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover rounded-xl"
                />
              </div>

              {/* TEXTO */}
              <div>
                <h3 className="text-2xl font-medium">
                  {project.title}
                </h3>

                <p className="mt-4 text-gray-300 leading-relaxed">
                  {project.description}
                </p>

                <Link
                  href={project.link}
                  className="inline-block mt-6 text-sm border-b border-gray-400 hover:border-white transition"
                >
                  Ver proyecto →
                </Link>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  )
}