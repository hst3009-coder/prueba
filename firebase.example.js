import { Card, Eyebrow } from './ui';
import { formatRD, trendArrow } from '../lib/format';

export default function SummaryCard({ label, value, change, changeLabel, tone = 'primary' }) {
  const toneColor = {
    primary: 'text-text-primary',
    positive: 'text-positive',
    negative: 'text-negative',
  }[tone];

  const changeIsNegativeVisual = typeof change === 'number' && change < 0;
  const changeColor = change === 0 || change === undefined
    ? 'text-text-muted'
    : changeIsNegativeVisual ? 'text-negative' : 'text-positive';

  return (
    <Card className="animate-fade-in">
      <Eyebrow>{label}</Eyebrow>
      <p className={`font-display font-bold text-[22px] mt-1.5 ${toneColor}`}>
        {typeof value === 'number' ? formatRD(value) : value}
      </p>
      {change !== undefined && (
        <p className={`text-xs mt-1.5 ${changeColor}`}>
          {change !== 0 && trendArrow(change)} {changeLabel}
        </p>
      )}
    </Card>
  );
}
