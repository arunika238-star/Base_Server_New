interface StatusBadgeProps {
  label: string;
  variant?: 'success' | 'pending' | 'info' | 'danger';
}

/** Badge status berwarna untuk status cucian maupun status pembayaran. */
export function StatusBadge({ label, variant }: StatusBadgeProps) {
  const autoVariant =
    variant ??
    (label === 'Lunas' || label === 'Selesai' || label === 'Siap Diambil'
      ? 'success'
      : label === 'Diterima' || label === 'Belum Bayar'
      ? 'pending'
      : 'info');

  return <span className={`badge ${autoVariant}`}>{label}</span>;
}
