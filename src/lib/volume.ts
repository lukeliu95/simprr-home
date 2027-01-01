export function litres(round: boolean, unit: string, length: number, width: number, depth: number) {
  const sides = round ? [width, depth] : [length, width, depth]
  if (!sides.every(n => Number.isFinite(n) && n > 0 && n <= 100000)) return null
  const area = round ? Math.PI * (width / 2) ** 2 : length * width
  return area * depth * (unit === 'inch' ? 2.54 : 1) ** 3 / 1000
}
