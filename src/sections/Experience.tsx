import Section from '../Components/Section'
import { experiences } from '../data/experience'
import TerminalCard from '../Components/TerminalCard'


export default function Experience() {
  return (
    <Section title="Pengalaman">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-7 lg:grid-cols-2">
        {experiences.map(({ role, slug, organization, period, details }) => (
          <TerminalCard key={role} pathTitle={`experience/${slug}`}>
            <article className="h-full">
              <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white md:text-xl">{role}</h3>
                  <p className="mt-1 text-sm text-teal-300 md:text-base">{organization}</p>
                </div>
                <span className="w-fit shrink-0 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 text-xs text-blue-200 md:text-sm">{period}</span>
              </div>
              <ul className="space-y-3 text-sm leading-relaxed text-slate-300 md:text-base">
                {details.map((detail) => <li key={detail} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400" />{detail}</li>)}
              </ul>
            </article>
          </TerminalCard>
        ))}
      </div>
    </Section>
  )
}

