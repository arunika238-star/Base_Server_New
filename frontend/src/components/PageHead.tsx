import type { ReactNode } from 'react';

interface PageHeadProps {
  eyebrow: string;
  title: string;
  desc: string;
  action?: ReactNode;
}

/** Header standar setiap halaman dengan label kategori, judul, deskripsi, dan tombol aksi opsional. */
export function PageHead({ eyebrow, title, desc, action }: PageHeadProps) {
  return (
    <div className="page-head">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{desc}</p>
      </div>
      {action}
    </div>
  );
}
