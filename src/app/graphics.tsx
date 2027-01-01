export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg className="arrow" aria-hidden="true" width="21" height="21" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
      <path d={diagonal ? 'M4 20 20 4M6 4h14v14' : 'M2 12h20m-7-7 7 7-7 7'} />
    </svg>
  )
}

export function Ornament() {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="-12 -12 24 24" fill="currentColor">
      {Array.from({length: 8}, (_, i) =>
        <path key={i} transform={`rotate(${i * 45})`} d="M0-1C-1-5-4-10 0-11 4-10 1-5 0-1Z" />
      )}
    </svg>
  )
}
