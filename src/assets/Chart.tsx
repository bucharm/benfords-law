import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'

type Props = {
  counts: number[] // 9 čísel: počty pro číslice 1–9
}

const BenfordChart = ({ counts }: Props) => {
  // celkový počet čísel, kvůli procentům
  const total = counts.reduce((sum, c) => sum + c, 0)

  const data = counts.map((count, i) => ({
    digit: i + 1,
    count: count,
    percent: total > 0 ? (count / total) * 100 : 0,
    benford: Math.log10(1 + 1 / (i + 1)) * 100,
  }))

  if (total === 0) {
    return <p className="empty">Zatím žádná čísla k zobrazení.</p>
  }

  return (
    <div className="chart-card">
      <h2>Četnost první číslice</h2>
      <p className="subtitle">Celkem {total} čísel</p>

      <BarChart
        style={{ width: '100%', aspectRatio: 1.8 }}
        responsive
        data={data}
        margin={{ top: 10, right: 10, left: 0, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#2a2f45" vertical={false} />
        <XAxis dataKey="digit" stroke="#8b93b0" tickLine={false} />
        <YAxis width="auto" stroke="#8b93b0" tickLine={false} axisLine={false} />
        <Tooltip
          cursor={{ fill: 'rgba(255,255,255,0.05)' }}
          contentStyle={{ background: '#1b1f33', border: '1px solid #2a2f45', borderRadius: 8 }}
        />
        <Bar dataKey="count" name="Počet" fill="#6c8cff" radius={[8, 8, 0, 0]} />
      </BarChart>

      <div className="percent-row">
        {data.map((d) => (
          <div key={d.digit} className="percent-cell">
            <span className="digit">{d.digit}</span>
            <span className="value">{d.percent.toFixed(1)} %</span>
            <span className="expected">Benford {d.benford.toFixed(1)} %</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default BenfordChart