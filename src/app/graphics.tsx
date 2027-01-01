export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg className="arrow" aria-hidden="true" width="18" height="18" viewBox="0 0 20 20"
      fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={diagonal ? 'M4 16 16 4M5 4h11v11' : 'M2 10h16m-6-6 6 6-6 6'} />
    </svg>
  )
}

// A set of contour lines between two ridges, narrowing toward the edge of the print.
export function Landscape() {
  return (
    <svg className="landscape" viewBox="0 0 460 178" fill="none" aria-hidden="true">
      <circle cx="326" cy="65" r="47" fill="var(--red)" />
      <g stroke="currentColor" strokeLinecap="round">
        {Array.from({ length: 29 }, (_, i) => {
          const t = i / 28
          const y = 32 + 123 * t
          const x = 232 - 75 * t
          return (
            <path key={i} strokeWidth={1.25 + t * .5}
              d={`M${6 + t * 28} ${144 + t * 17}
                C${162 - 55*t} ${119 + 47*t} ${x - 49} ${y + 5*t} ${x} ${y}
                C${x + 43} ${y - 6*t} ${317 - t*9} ${116 + t*43} ${451 - t*13} ${142 + t*21}`} />
          )
        })}
      </g>
      <path fill="var(--paper)" d="M0 126Q93 97 182 134T460 93V178H0Z"/>
      <g stroke="currentColor" strokeLinecap="round">
        {Array.from({ length: 14 }, (_, i) => {
          const t = i / 13
          return <path key={i} strokeWidth={1.6 - t * .35}
            d={`M${3+t*8} ${130+t*38}Q${94+t*30} ${101+t*60} ${182+t*10} ${138+t*30}
              T${457-t*2} ${97+t*71}`} />
        })}
      </g>
    </svg>
  )
}
