'use client'

import { useState, type FormEvent } from 'react'
import { litres } from '@/lib/volume'

export function Soil() {
  const [round, setRound] = useState(false)
  const [unit, setUnit] = useState('cm')
  const [result, setResult] = useState<number | null>(null)

  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    setResult(litres(round, unit, Number(values.get('length')), Number(values.get('width')), Number(values.get('depth'))))
  }

  return (
    <section id="soil">
      <h2>土量计算器</h2>
      <p>量花盆内侧，深度填打算装土的高度。</p>
      <form onSubmit={calculate} onChange={() => setResult(null)}>
        <div className="garden-fields">
          <label>花盆形状
            <select value={round ? 'round' : 'box'} onChange={e => setRound(e.target.value === 'round')}>
              <option value="box">长方形</option>
              <option value="round">圆形</option>
            </select>
          </label>
          <label>尺寸单位
            <select value={unit} onChange={e => setUnit(e.target.value)}>
              <option value="cm">厘米</option>
              <option value="inch">英寸</option>
            </select>
          </label>
        </div>
        <div className="garden-fields" key={unit + round}>
          {(!round ? [['length', '长', '50'], ['width', '宽', '20']] : [['width', '直径', '30']])
            .concat([['depth', '填土深度', '18']]).map(([name, label, example]) => (
              <label key={name}>{label}
                <input type="number" name={name} inputMode="decimal" required min="0.001" max="100000"
                  step="any" defaultValue={unit === 'cm' ? example : ''} />
              </label>
            ))}
        </div>
        <div className="garden-result">
          <button type="submit">计算土量</button>
          <output aria-live="polite">
            {result !== null && (result < .01 ? '不到 0.01 升' : '约 ' + Number(result.toFixed(2)) + ' 升')}
          </output>
        </div>
      </form>
      <p>按长方体或圆柱体估算，未扣除根团和排水层的体积。</p>
    </section>
  )
}
