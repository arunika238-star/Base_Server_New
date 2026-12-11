import type { LucideIcon } from 'lucide-react';
import { ArrowUpRight } from 'lucide-react';

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  change: string;
  note: string;
  color: 'green' | 'blue' | 'orange' | 'purple';
}

/** Kartu ringkasan metrik untuk Dashboard, Pembayaran, dan Laporan. */
export function StatCard({
  icon: Icon,
  label,
  value,
  change,
  note,
  color,
}: StatCardProps) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{label}</span>
        <div className={`stat-icon ${color}`}>
          <Icon size={19} />
        </div>
      </div>
      <h2>{value}</h2>
      <div className="stat-foot">
        <span className="positive">
          <ArrowUpRight size={13} />
          {change}
        </span>
        <small>{note}</small>
      </div>
    </div>
  );
}
