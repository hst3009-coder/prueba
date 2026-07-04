import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { formatRD } from '../lib/format';

const PALETTE = ['#00B4D8', '#1ABC9C', '#F4A340', '#E63946', '#7C6CF6', '#4CC9F0', '#F45B69', '#8AC926', '#FFCA3A', '#B5838D'];

export default function CategoryPie({ data, height = 300, onSliceClick }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie
          data={data}
          dataKey="monto"
          nameKey="nombre"
          cx="50%"
          cy="45%"
          innerRadius="45%"
          outerRadius="75%"
          paddingAngle={1.5}
          onClick={(entry) => onSliceClick && onSliceClick(entry.nombre)}
          cursor={onSliceClick ? 'pointer' : 'default'}
        >
          {data.map((entry, i) => (
            <Cell key={entry.nombre} fill={PALETTE[i % PALETTE.length]} stroke="var(--color-surface)" strokeWidth={2} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            backgroundColor: 'var(--color-surface-2)',
            border: '1px solid var(--color-border)',
            borderRadius: 8,
            fontSize: 12,
          }}
          formatter={(value, name) => [formatRD(value), name]}
        />
        <Legend
          wrapperStyle={{ fontSize: 11, color: 'var(--color-text-secondary)' }}
          iconType="circle"
          iconSize={8}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
