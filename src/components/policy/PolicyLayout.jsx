import React from 'react'

// Shared body for the privacy / terms / refund pages:
// a sticky numbered index on the left, plain numbered sections (separated by lines, no cards) on the right.
// titles may already start with "1. "; the layout numbers them itself
const cleanTitle = (title) => String(title ?? '').replace(/^\s*\d+[.)]\s*/, '')

const PolicyLayout = ({ intro, sections = [] }) => {
  return (
    <div className="mx-auto max-w-screen-2xl px-4 py-12 sm:px-10 lg:py-16">
      {intro && <p className="mb-12 max-w-3xl text-base leading-8 text-gray-300">{intro}</p>}

      <div className="grid gap-10 lg:grid-cols-[260px_1fr] lg:gap-16">
        {/* index (desktop) */}
        <nav aria-label="Sections" className="hidden lg:block">
          <ol className="sticky top-28 space-y-1 border-l border-white/10">
            {sections.map((section, i) => (
              <li key={i}>
                <a
                  href={`#section-${i + 1}`}
                  className="-ml-px flex gap-3 border-l border-transparent py-1.5 pl-4 text-sm leading-6 text-gray-400 transition-colors hover:border-[#8BBB92] hover:text-white"
                >
                  <span className="tabular-nums text-gray-500">{String(i + 1).padStart(2, '0')}</span>
                  <span>{cleanTitle(section.title)}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* sections */}
        <div className="max-w-3xl divide-y divide-white/10">
          {sections.map((section, i) => {
            const ListTag = section.ordered ? 'ol' : 'ul'
            return (
              <section key={i} id={`section-${i + 1}`} className="scroll-mt-28 py-8 first:pt-0">
                <h2 className="flex items-baseline gap-3 text-lg font-semibold text-white">
                  <span className="text-sm font-medium tabular-nums text-[#8BBB92]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {cleanTitle(section.title)}
                </h2>

                <div className="mt-4 space-y-3 text-sm leading-7 text-gray-400">
                  {section.intro && <p>{section.intro}</p>}

                  {section.items && (
                    <ListTag
                      className={`flex flex-col gap-2 ${section.ordered ? 'list-decimal pl-5' : ''}`}
                    >
                      {section.items.map((item, j) =>
                        section.ordered ? (
                          <li key={j} className="pl-1">
                            {item}
                          </li>
                        ) : (
                          <li key={j} className="flex items-start gap-3">
                            <span className="mt-3 h-1 w-1 flex-shrink-0 rounded-full bg-[#8BBB92]" />
                            {item}
                          </li>
                        ),
                      )}
                    </ListTag>
                  )}

                  {section.extra && section.extra.map((para, j) => <p key={j}>{para}</p>)}
                  {section.note && <p>{section.note}</p>}
                  {section.text && <p>{section.text}</p>}
                </div>
              </section>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default PolicyLayout
