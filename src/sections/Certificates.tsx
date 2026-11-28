import { FaAward } from 'react-icons/fa6'
import Section from '../Components/Section'
import { certificates } from '../data/certificates'
import TerminalCard from '../Components/TerminalCard'



export default function Certificates() {
  return (
    <Section title="Sertifikat">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-7 md:grid-cols-2">
        {certificates.map((certificate, index) => (
          <TerminalCard key={index} pathTitle={`certificates/${certificate.slug}`}>

            <a
              href={certificate.image}
              target="_blank"
              rel="noreferrer"
              aria-label={`Buka gambar sertifikat ${certificate.title} ukuran penuh`}
              className="flex aspect-[16/10] items-center justify-center overflow-hidden bg-gray-900/40 p-3 rounded-2xl sm:p-5 border border-gray-700"
            >
              <img
                src={certificate.image}
                alt={`Sertifikat ${certificate.title} dari ${certificate.organization}`}
                loading="lazy"
                className="h-full w-full object-contain transition-transform duration-300 rounded-xl group-hover:scale-[1.02]"
              />
            </a>
            <div className="flex items-start gap-4 p-5 sm:p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border text-xl text-teal-300">
                <FaAward aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="font-semibold leading-relaxed text-white">{certificate.title}</h3>
                <p className="mt-1 text-sm text-slate-400">{certificate.organization}</p>
              </div>
            </div>
          </TerminalCard>
        ))}
      </div>
    </Section>
  )
}

