import React from 'react';
import { getStatusBadgeClass } from '../../utils/formatters';

export default function StatusBadge({ status, className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${getStatusBadgeClass(
        status
      )} ${className}`}
    >
      {status}
    </span>
  );
}
