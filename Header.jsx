import { Card, Eyebrow, Badge } from './ui';

export default function TrendCard({ icon, label, value, badgeLabel, badgeTone, note }) {
  return (
    <Card>
      <Eyebrow>{icon} {label}</Eyebrow>
      <div className="flex items-center justify-between mt-1.5">
        <p className="font-display font-bold text-base">{value}</p>
        <Badge tone={badgeTone}>{badgeLabel}</Badge>
      </div>
      <p className="text-[11px] text-text-muted mt-1">{note}</p>
    </Card>
  );
}
