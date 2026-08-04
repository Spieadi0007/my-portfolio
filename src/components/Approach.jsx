/**
 * The thesis section.
 *
 * Every other role in a company has authority and accountability matched:
 * engineers own how it's built and answer for how it's built. Product is the
 * one seat where they're deliberately mismatched — and that gap is the job.
 *
 * The visual argument is the asymmetry itself: a short left column against a
 * long right one, with the accent rule on the right growing to match. No
 * invented numbers, no chart — the imbalance is the data.
 */
const controlled = [
  'The problem we agree to solve',
  'The order we do things in',
  'How clearly it gets written down',
]

const answerableFor = [
  'Whether we built the right thing',
  'Whether engineering lost a month',
  'Whether leadership trusts the plan',
  'Whether the number actually moved',
  'Whether the person who raised it felt heard',
  'Whether the team still wants to be here on Monday',
]

export default function Approach() {
  return (
    <div id="approach" className="max-w-3xl mx-auto space-y-10 animate-fade-in-delay-3">
      {/* The claim */}
      <div className="space-y-5">
        <h3 className="text-2xl md:text-3xl font-bold leading-snug tracking-tight transition-colors text-fg">
          The title says product.{' '}
          <span className="transition-colors text-accent">Most of the job isn’t.</span>
        </h3>
        <p className="text-lg leading-relaxed transition-colors text-fg-muted">
          It’s getting two directors to want the same thing. Telling someone
          their idea is dead without making an enemy. Absorbing panic so it
          never reaches the people building. Saying “I got this wrong” early
          enough that it’s information instead of damage.
        </p>
      </div>

      {/* The asymmetry */}
      {/* items-start, so each rule is only as long as its own list.
          Stretched to equal height the asymmetry disappears. */}
      <div className="grid items-start gap-8 md:grid-cols-2 md:gap-10">
        <div className="border-l-2 pl-5 transition-colors border-line">
          <h4 className="text-xs font-semibold uppercase tracking-wider mb-4 transition-colors text-fg-subtle">
            What I control
          </h4>
          <ul className="space-y-3">
            {controlled.map((item) => (
              <li
                key={item}
                className="text-base md:text-lg leading-snug transition-colors text-fg-muted"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="border-l-2 pl-5 transition-colors border-accent-vivid">
          <h4 className="text-xs font-semibold uppercase tracking-wider mb-4 transition-colors text-accent">
            What I answer for
          </h4>
          <ul className="space-y-3">
            {answerableFor.map((item) => (
              <li
                key={item}
                className="text-base md:text-lg leading-snug transition-colors text-fg"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* The turn */}
      <p className="text-lg md:text-xl leading-relaxed transition-colors text-fg-muted">
        None of the second list is in a job description, and all of it decides
        whether the product works.{' '}
        <span className="font-semibold transition-colors text-fg">
          I have authority over none of it and responsibility for all of it.
        </span>{' '}
        That gap is the job. Everything else is paperwork around it.
      </p>
    </div>
  )
}
