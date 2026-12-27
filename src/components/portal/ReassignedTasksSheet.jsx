// // import React, { useMemo, useState } from 'react';
// // import {
// //   FileSpreadsheet,
// //   Search,
// //   Download,
// //   ExternalLink,
// //   AlertCircle,
// //   CheckCircle2,
// // } from 'lucide-react';

// // export function maskPhone(phone) {
// //   if (!phone) return '—';
// //   const digits = String(phone).replace(/\D/g, '');
// //   if (digits.length < 4) return '****';
// //   if (digits.length <= 6) {
// //     return `${digits.slice(0, 2)}${'*'.repeat(digits.length - 2)}`;
// //   }
// //   return `${digits.slice(0, 4)}${'*'.repeat(Math.max(2, digits.length - 6))}${digits.slice(-2)}`;
// // }

// // export function maskEmail(email) {
// //   if (!email || !String(email).includes('@')) return '—';
// //   const [local, domain] = String(email).trim().split('@');
// //   if (!local || !domain) return '—';
// //   const start = local.slice(0, 2);
// //   const end = local.length > 3 ? local.slice(-1) : '';
// //   const stars = '*'.repeat(Math.max(2, local.length - start.length - end.length));
// //   return `${start}${stars}${end}@${domain}`;
// // }

// // export default function ReassignedTasksSheet({
// //   tasks = [],
// //   activeTaskId = null,
// //   onOpenTask,
// //   onMarkCompleted,
// // }) {
// //   const [search, setSearch] = useState('');

// //   const filteredTasks = useMemo(() => {
// //     const q = search.trim().toLowerCase();
// //     if (!q) return tasks;
// //     return tasks.filter((t) => {
// //       const client = t.clientInfo || {};
// //       return [
// //         t.id,
// //         t.listingCode,
// //         t.listingTitle,
// //         t.listingType,
// //         t.locality,
// //         t.city,
// //         t.status,
// //         t.note,
// //         client.ownerName,
// //         client.visitingCustomer,
// //         maskPhone(client.ownerPhone),
// //         maskEmail(client.ownerEmail),
// //       ]
// //         .filter(Boolean)
// //         .some((val) => String(val).toLowerCase().includes(q));
// //     });
// //   }, [tasks, search]);

// //   const handleExportCSV = () => {
// //     const headers = [
// //       'Listing Code',
// //       'Property Title',
// //       'Type',
// //       'Location',
// //       'Client Name',
// //       'Mobile (Masked)',
// //       'Email (Masked)',
// //       'Visiting Customer',
// //       'Status',
// //       'Admin Note',
// //     ];

// //     const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;

// //     const rows = filteredTasks.map((t) => {
// //       const client = t.clientInfo || {};
// //       return [
// //         t.listingCode || t.id || '',
// //         t.listingTitle || '',
// //         t.listingType || '',
// //         [t.locality, t.city].filter(Boolean).join(', '),
// //         client.ownerName || '',
// //         maskPhone(client.ownerPhone),
// //         maskEmail(client.ownerEmail),
// //         client.visitingCustomer || '',
// //         t.status || 'Reassigned',
// //         t.note || '',
// //       ]
// //         .map(esc)
// //         .join(',');
// //     });

// //     const csv = [headers.join(','), ...rows].join('\n');
// //     const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
// //     const url = URL.createObjectURL(blob);
// //     const a = document.createElement('a');
// //     a.href = url;
// //     a.download = `reassigned-tasks-${new Date().toISOString().slice(0, 10)}.csv`;
// //     a.click();
// //     URL.revokeObjectURL(url);
// //   };

// //   return (
// //     <div className="border-t border-[#E8DFD1] bg-[#FFFDF9] px-5 py-4">
// //       <div className="mb-3 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
// //         <div className="flex items-center gap-2">
// //           <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#731A15] text-white">
// //             <FileSpreadsheet className="h-3.5 w-3.5" />
// //           </div>
// //           <div>
// //             <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#731A15]">
// //               Reassigned Tasks Sheet ({filteredTasks.length})
// //             </h3>
// //             <p className="text-[11px] text-[#595957]">
// //               Synced from Admin Panel • Customer mobile &amp; email masked
// //             </p>
// //           </div>
// //         </div>

// //         <div className="flex flex-wrap items-center gap-2">
// //           <div className="relative">
// //             <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9B7B34]" />
// //             <input
// //               type="text"
// //               value={search}
// //               onChange={(e) => setSearch(e.target.value)}
// //               placeholder="Search code, client, status..."
// //               className="w-48 rounded-lg border border-[#E8DFD1] bg-white py-1.5 pl-8 pr-3 text-xs text-[#1E1E1D] outline-none focus:border-[#731A15]"
// //             />
// //           </div>

// //           <button
// //             type="button"
// //             onClick={handleExportCSV}
// //             disabled={filteredTasks.length === 0}
// //             className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8DFD1] bg-white px-3 py-1.5 text-xs font-bold text-[#731A15] transition hover:bg-[#FAF7F2] disabled:opacity-50"
// //           >
// //             <Download className="h-3.5 w-3.5" />
// //             Export CSV
// //           </button>
// //         </div>
// //       </div>

// //       <div className="max-h-[320px] overflow-auto rounded-xl border border-[#DDD2C2]">
// //         <table className="w-full min-w-[1060px] border-collapse text-left text-xs">
// //           <thead className="sticky top-0 z-10 bg-[#F3ECE2] text-[11px] font-bold uppercase tracking-wide text-[#5C1410]">
// //             <tr>
// //               <th className="w-10 border-b border-r border-[#DDD2C2] bg-[#EAE0D2] px-2 py-2.5 text-center text-[#595957]">
// //                 #
// //               </th>
// //               <th className="border-b border-r border-[#DDD2C2] px-3 py-2.5">Code</th>
// //               <th className="border-b border-r border-[#DDD2C2] px-3 py-2.5">Property</th>
// //               <th className="border-b border-r border-[#DDD2C2] px-3 py-2.5">Type &amp; Location</th>
// //               <th className="border-b border-r border-[#DDD2C2] px-3 py-2.5">Client</th>
// //               <th className="border-b border-r border-[#DDD2C2] px-3 py-2.5">Phone (Masked)</th>
// //               <th className="border-b border-r border-[#DDD2C2] px-3 py-2.5">Email (Masked)</th>
// //               <th className="border-b border-r border-[#DDD2C2] px-3 py-2.5">Visiting Customer</th>
// //               <th className="border-b border-r border-[#DDD2C2] px-3 py-2.5">Status</th>
// //               <th className="min-w-[180px] border-b border-r border-[#DDD2C2] px-3 py-2.5">Note</th>
// //               <th className="sticky right-0 border-b border-[#DDD2C2] bg-[#EAE0D2] px-3 py-2.5 text-center">
// //                 Action
// //               </th>
// //             </tr>
// //           </thead>

// //           <tbody className="divide-y divide-[#E8DFD1] font-medium text-[#1E1E1D]">
// //             {filteredTasks.map((task, idx) => {
// //               const client = task.clientInfo || {};
// //               const isActive = activeTaskId && activeTaskId === task.id;
// //               const isDone = task.status === 'Completed';
// //               const rowBg = isActive
// //                 ? 'bg-[#FDF3E7]'
// //                 : idx % 2 === 0
// //                 ? 'bg-white'
// //                 : 'bg-[#FCF9F4]';

// //               return (
// //                 <tr key={task.id || idx} className={`${rowBg} hover:bg-[#F7EFE4]`}>
// //                   <td className="border-r border-[#E8DFD1] bg-[#FAF7F2] px-2 py-2 text-center font-mono text-[11px] text-[#595957]">
// //                     {idx + 1}
// //                   </td>
// //                   <td className="whitespace-nowrap border-r border-[#E8DFD1] px-3 py-2 font-mono font-bold text-[#731A15]">
// //                     {task.listingCode || task.id || '—'}
// //                   </td>
// //                   <td className="whitespace-nowrap border-r border-[#E8DFD1] px-3 py-2 font-bold">
// //                     {task.listingTitle || '—'}
// //                   </td>
// //                   <td className="whitespace-nowrap border-r border-[#E8DFD1] px-3 py-2 text-[#595957]">
// //                     {[task.listingType, [task.locality, task.city].filter(Boolean).join(', ')]
// //                       .filter(Boolean)
// //                       .join(' • ') || '—'}
// //                   </td>
// //                   <td className="whitespace-nowrap border-r border-[#E8DFD1] px-3 py-2">
// //                     {client.ownerName || '—'}
// //                   </td>
// //                   <td className="whitespace-nowrap border-r border-[#E8DFD1] px-3 py-2 font-mono">
// //                     {maskPhone(client.ownerPhone)}
// //                   </td>
// //                   <td className="whitespace-nowrap border-r border-[#E8DFD1] px-3 py-2 text-[#595957]">
// //                     {maskEmail(client.ownerEmail)}
// //                   </td>
// //                   <td className="whitespace-nowrap border-r border-[#E8DFD1] px-3 py-2">
// //                     {client.visitingCustomer || '—'}
// //                   </td>
// //                   <td className="whitespace-nowrap border-r border-[#E8DFD1] px-3 py-2">
// //                     <span
// //                       className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold ${
// //                         isDone
// //                           ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
// //                           : 'border-[#E8DFD1] bg-[#FDF5E6] text-[#9B7B34]'
// //                       }`}
// //                     >
// //                       {task.status || 'Reassigned'}
// //                     </span>
// //                   </td>
// //                   <td className="border-r border-[#E8DFD1] px-3 py-2 text-[#731A15]">
// //                     {task.note ? (
// //                       <span className="inline-flex items-start gap-1">
// //                         <AlertCircle className="mt-0.5 h-3 w-3 shrink-0" />
// //                         <span>{task.note}</span>
// //                       </span>
// //                     ) : (
// //                       '—'
// //                     )}
// //                   </td>
// //                   <td className={`sticky right-0 border-l border-[#E8DFD1] px-3 py-2 text-center ${rowBg}`}>
// //                     <div className="inline-flex items-center gap-1.5">
// //                       <button
// //                         type="button"
// //                         onClick={() => onOpenTask?.(task)}
// //                         className="inline-flex items-center gap-1 rounded-md bg-[#731A15] px-2.5 py-1 text-[11px] font-bold text-white transition hover:bg-[#5A0311]"
// //                       >
// //                         <ExternalLink className="h-3 w-3" />
// //                         Open
// //                       </button>
// //                       {!isDone && onMarkCompleted && (
// //                         <button
// //                           type="button"
// //                           onClick={() => onMarkCompleted(task)}
// //                           title="Mark Completed"
// //                           className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1 text-[11px] font-bold text-emerald-700 transition hover:bg-emerald-100"
// //                         >
// //                           <CheckCircle2 className="h-3 w-3" />
// //                           Done
// //                         </button>
// //                       )}
// //                     </div>
// //                   </td>
// //                 </tr>
// //               );
// //             })}
// //           </tbody>
// //         </table>
// //       </div>
// //     </div>
// //   );
// // }




// import React, { useMemo, useState } from 'react';
// import * as XLSX from 'xlsx';
// import {
//   FileSpreadsheet,
//   Search,
//   Download,
//   ExternalLink,
//   AlertCircle,
//   CheckCircle2,
// } from 'lucide-react';
// import { maskPhone, maskEmail } from '../utils/reassignedTasks';

// export default function ReassignedTasksSheet({
//   tasks = [],
//   activeTaskId = null,
//   onOpenTask,
//   onMarkCompleted,
// }) {
//   const [search, setSearch] = useState('');

//   const filteredTasks = useMemo(() => {
//     const q = search.trim().toLowerCase();
//     if (!q) return tasks;
//     return tasks.filter((t) => {
//       const client = t.clientInfo || {};
//       return [
//         t.id,
//         t.listingCode,
//         t.listingTitle,
//         t.listingType,
//         t.locality,
//         t.city,
//         t.status,
//         t.note,
//         client.ownerName,
//         client.visitingCustomer,
//         maskPhone(client.ownerPhone),
//         maskEmail(client.ownerEmail),
//       ]
//         .filter(Boolean)
//         .some((val) => String(val).toLowerCase().includes(q));
//     });
//   }, [tasks, search]);

//   const handleExportExcel = () => {
//     const rows = filteredTasks.map((t, idx) => {
//       const client = t.clientInfo || {};
//       return {
//         '#': idx + 1,
//         'Listing Code': t.listingCode || t.id || '—',
//         'Property Title': t.listingTitle || '—',
//         Type: t.listingType || '—',
//         Location: [t.locality, t.city].filter(Boolean).join(', ') || '—',
//         'Client Name': client.ownerName || '—',
//         'Mobile (Masked)': maskPhone(client.ownerPhone),
//         'Email (Masked)': maskEmail(client.ownerEmail),
//         'Visiting Customer': client.visitingCustomer || '—',
//         Status: t.status || 'Reassigned',
//         'Admin Note': t.note || '—',
//       };
//     });

//     const worksheet = XLSX.utils.json_to_sheet(rows);
//     const headers = rows.length ? Object.keys(rows[0]) : [];
//     worksheet['!cols'] = headers.map((header) => {
//       const maxLen = rows.reduce(
//         (max, row) => Math.max(max, String(row[header] ?? '').length),
//         header.length
//       );
//       return { wch: Math.min(Math.max(maxLen + 4, 12), 40) };
//     });

//     const workbook = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(workbook, worksheet, 'Reassigned Tasks');
//     XLSX.writeFile(
//       workbook,
//       `reassigned-tasks-${new Date().toISOString().slice(0, 10)}.xlsx`
//     );
//   };

//   return (
//     <div className="border-t border-[#E8DFD1] bg-[#FFFDF9] px-5 py-4">
//       <div className="mb-3 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
//         <div className="flex items-center gap-2">
//           <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#731A15] text-white">
//             <FileSpreadsheet className="h-3.5 w-3.5" />
//           </div>
//           <div>
//             <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#731A15]">
//               Reassigned Tasks Sheet ({filteredTasks.length})
//             </h3>
//             <p className="text-[11px] text-[#595957]">
//               Synced from Admin Panel • Customer mobile &amp; email masked
//             </p>
//           </div>
//         </div>

//         <div className="flex flex-wrap items-center gap-2">
//           <div className="relative">
//             <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9B7B34]" />
//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder="Search code, client, status..."
//               className="w-48 rounded-lg border border-[#E8DFD1] bg-white py-1.5 pl-8 pr-3 text-xs text-[#1E1E1D] outline-none focus:border-[#731A15]"
//             />
//           </div>

//           <button
//             type="button"
//             onClick={handleExportExcel}
//             disabled={filteredTasks.length === 0}
//             className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8DFD1] bg-white px-3 py-1.5 text-xs font-bold text-[#731A15] transition hover:bg-[#FAF7F2] disabled:opacity-50"
//           >
//             <Download className="h-3.5 w-3.5" />
//             Export Excel
//           </button>
//         </div>
//       </div>

//       <div className="max-h-[320px] overflow-auto rounded-xl border border-[#DDD2C2]">
//         <table className="w-full min-w-[1060px] border-collapse text-left text-xs">
//           <thead className="sticky top-0 z-10 bg-[#F3ECE2] text-[11px] font-bold uppercase tracking-wide text-[#5C1410]">
//             <tr>
//               <th className="w-10 border-b border-r border-[#DDD2C2] bg-[#EAE0D2] px-2 py-2.5 text-center text-[#595957]">
//                 #
//               </th>
//               <th className="border-b border-r border-[#DDD2C2] px-3 py-2.5">Code</th>
//               <th className="border-b border-r border-[#DDD2C2] px-3 py-2.5">Property</th>
//               <th className="border-b border-r border-[#DDD2C2] px-3 py-2.5">Type &amp; Location</th>
//               <th className="border-b border-r border-[#DDD2C2] px-3 py-2.5">Client</th>
//               <th className="border-b border-r border-[#DDD2C2] px-3 py-2.5">Phone (Masked)</th>
//               <th className="border-b border-r border-[#DDD2C2] px-3 py-2.5">Email (Masked)</th>
//               <th className="border-b border-r border-[#DDD2C2] px-3 py-2.5">Visiting Customer</th>
//               <th className="border-b border-r border-[#DDD2C2] px-3 py-2.5">Status</th>
//               <th className="min-w-[180px] border-b border-r border-[#DDD2C2] px-3 py-2.5">Note</th>
//               <th className="sticky right-0 border-b border-[#DDD2C2] bg-[#EAE0D2] px-3 py-2.5 text-center">
//                 Action
//               </th>
//             </tr>
//           </thead>

//           <tbody className="divide-y divide-[#E8DFD1] font-medium text-[#1E1E1D]">
//             {filteredTasks.map((task, idx) => {
//               const client = task.clientInfo || {};
//               const isActive = activeTaskId && activeTaskId === task.id;
//               const isDone = task.status === 'Completed';
//               const rowBg = isActive
//                 ? 'bg-[#FDF3E7]'
//                 : idx % 2 === 0
//                 ? 'bg-white'
//                 : 'bg-[#FCF9F4]';

//               return (
//                 <tr key={task.id || idx} className={`${rowBg} hover:bg-[#F7EFE4]`}>
//                   <td className="border-r border-[#E8DFD1] bg-[#FAF7F2] px-2 py-2 text-center font-mono text-[11px] text-[#595957]">
//                     {idx + 1}
//                   </td>
//                   <td className="whitespace-nowrap border-r border-[#E8DFD1] px-3 py-2 font-mono font-bold text-[#731A15]">
//                     {task.listingCode || task.id || '—'}
//                   </td>
//                   <td className="whitespace-nowrap border-r border-[#E8DFD1] px-3 py-2 font-bold">
//                     {task.listingTitle || '—'}
//                   </td>
//                   <td className="whitespace-nowrap border-r border-[#E8DFD1] px-3 py-2 text-[#595957]">
//                     {[task.listingType, [task.locality, task.city].filter(Boolean).join(', ')]
//                       .filter(Boolean)
//                       .join(' • ') || '—'}
//                   </td>
//                   <td className="whitespace-nowrap border-r border-[#E8DFD1] px-3 py-2">
//                     {client.ownerName || '—'}
//                   </td>
//                   <td className="whitespace-nowrap border-r border-[#E8DFD1] px-3 py-2 font-mono">
//                     {maskPhone(client.ownerPhone)}
//                   </td>
//                   <td className="whitespace-nowrap border-r border-[#E8DFD1] px-3 py-2 text-[#595957]">
//                     {maskEmail(client.ownerEmail)}
//                   </td>
//                   <td className="whitespace-nowrap border-r border-[#E8DFD1] px-3 py-2">
//                     {client.visitingCustomer || '—'}
//                   </td>
//                   <td className="whitespace-nowrap border-r border-[#E8DFD1] px-3 py-2">
//                     <span
//                       className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold ${
//                         isDone
//                           ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
//                           : 'border-[#E8DFD1] bg-[#FDF5E6] text-[#9B7B34]'
//                       }`}
//                     >
//                       {task.status || 'Reassigned'}
//                     </span>
//                   </td>
//                   <td className="border-r border-[#E8DFD1] px-3 py-2 text-[#731A15]">
//                     {task.note ? (
//                       <span className="inline-flex items-start gap-1">
//                         <AlertCircle className="mt-0.5 h-3 w-3 shrink-0" />
//                         <span>{task.note}</span>
//                       </span>
//                     ) : (
//                       '—'
//                     )}
//                   </td>
//                   <td className={`sticky right-0 border-l border-[#E8DFD1] px-3 py-2 text-center ${rowBg}`}>
//                     <div className="inline-flex items-center gap-1.5">
//                       <button
//                         type="button"
//                         onClick={() => onOpenTask?.(task)}
//                         className="inline-flex items-center gap-1 rounded-md bg-[#731A15] px-2.5 py-1 text-[11px] font-bold text-white transition hover:bg-[#5A0311]"
//                       >
//                         <ExternalLink className="h-3 w-3" />
//                         Open
//                       </button>
//                       {!isDone && onMarkCompleted && (
//                         <button
//                           type="button"
//                           onClick={() => onMarkCompleted(task)}
//                           title="Mark Completed"
//                           className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1 text-[11px] font-bold text-emerald-700 transition hover:bg-emerald-100"
//                         >
//                           <CheckCircle2 className="h-3 w-3" />
//                           Done
//                         </button>
//                       )}
//                     </div>
//                   </td>
//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }



import React, { useMemo, useState } from 'react';
import * as XLSX from 'xlsx';
import {
  FileSpreadsheet,
  Search,
  Download,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';

export function maskPhone(phone) {
  if (!phone || phone === '—') return '—';
  const digits = String(phone).replace(/\D/g, '');
  if (digits.length < 4) return '****';
  if (digits.length <= 6) {
    return `${digits.slice(0, 2)}${'*'.repeat(digits.length - 2)}`;
  }
  return `${digits.slice(0, 4)}${'*'.repeat(Math.max(2, digits.length - 6))}${digits.slice(-2)}`;
}

export function maskEmail(email) {
  if (!email || email === '—' || !String(email).includes('@')) return '—';
  const [local, domain] = String(email).trim().split('@');
  if (!local || !domain) return '—';
  const start = local.slice(0, 2);
  const end = local.length > 3 ? local.slice(-1) : '';
  const stars = '*'.repeat(Math.max(2, local.length - start.length - end.length));
  return `${start}${stars}${end}@${domain}`;
}

export default function ReassignedTasksSheet({
  tasks = [],
  activeTaskId = null,
  onOpenTask,
  onMarkCompleted,
}) {
  const [search, setSearch] = useState('');

  const filteredTasks = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return tasks;
    return tasks.filter((t) => {
      const client = t.clientInfo || {};
      return [
        t.id,
        t.listingCode,
        t.listingTitle,
        t.listingType,
        t.locality,
        t.city,
        t.status,
        t.note,
        client.ownerName,
        client.visitingCustomer,
        maskPhone(client.ownerPhone),
        maskEmail(client.ownerEmail),
      ]
        .filter(Boolean)
        .some((val) => String(val).toLowerCase().includes(q));
    });
  }, [tasks, search]);

  const handleExportExcel = () => {
    const rows = filteredTasks.map((t, idx) => {
      const client = t.clientInfo || {};
      return {
        '#': idx + 1,
        'Listing Code': t.listingCode || t.id || '—',
        'Property Title': t.listingTitle || '—',
        Type: t.listingType || '—',
        Location: [t.locality, t.city].filter(Boolean).join(', ') || '—',
        'Client Name': client.ownerName || '—',
        'Mobile (Masked)': maskPhone(client.ownerPhone),
        'Email (Masked)': maskEmail(client.ownerEmail),
        'Visiting Customer': client.visitingCustomer || '—',
        Status: t.status || 'Reassigned',
        'Admin Note': t.note || '—',
      };
    });

    const worksheet = XLSX.utils.json_to_sheet(rows);
    const headers = rows.length ? Object.keys(rows[0]) : [];
    worksheet['!cols'] = headers.map((header) => {
      const maxLen = rows.reduce(
        (max, row) => Math.max(max, String(row[header] ?? '').length),
        header.length
      );
      return { wch: Math.min(Math.max(maxLen + 4, 12), 40) };
    });

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Reassigned Tasks');
    XLSX.writeFile(
      workbook,
      `reassigned-tasks-${new Date().toISOString().slice(0, 10)}.xlsx`
    );
  };

  return (
    <div className="border-t border-[#E8DFD1] bg-[#FFFDF9] px-5 py-4">
      <div className="mb-3 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#731A15] text-white">
            <FileSpreadsheet className="h-3.5 w-3.5" />
          </div>
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#731A15]">
              Reassigned Tasks Sheet ({filteredTasks.length})
            </h3>
            <p className="text-[11px] text-[#595957]">
              Synced from Admin Panel • Customer mobile &amp; email masked
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9B7B34]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search code, client, status..."
              className="w-48 rounded-lg border border-[#E8DFD1] bg-white py-1.5 pl-8 pr-3 text-xs text-[#1E1E1D] outline-none focus:border-[#731A15]"
            />
          </div>

          {/* <button
            type="button"
            onClick={handleExportExcel}
            disabled={filteredTasks.length === 0}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8DFD1] bg-white px-3 py-1.5 text-xs font-bold text-[#731A15] transition hover:bg-[#FAF7F2] disabled:opacity-50"
          >
            <Download className="h-3.5 w-3.5" />
            Export Excel
          </button> */}
        </div>
      </div>

      <div className="max-h-[320px] overflow-auto rounded-xl border border-[#DDD2C2]">
        <table className="w-full min-w-[1060px] border-collapse text-left text-xs">
          <thead className="sticky top-0 z-10 bg-[#F3ECE2] text-[11px] font-bold uppercase tracking-wide text-[#5C1410]">
            <tr>
              <th className="w-10 border-b border-r border-[#DDD2C2] bg-[#EAE0D2] px-2 py-2.5 text-center text-[#595957]">
                #
              </th>
              <th className="border-b border-r border-[#DDD2C2] px-3 py-2.5">Code</th>
              <th className="border-b border-r border-[#DDD2C2] px-3 py-2.5">Property</th>
              <th className="border-b border-r border-[#DDD2C2] px-3 py-2.5">Type &amp; Location</th>
              <th className="border-b border-r border-[#DDD2C2] px-3 py-2.5">Client</th>
              <th className="border-b border-r border-[#DDD2C2] px-3 py-2.5">Phone (Masked)</th>
              <th className="border-b border-r border-[#DDD2C2] px-3 py-2.5">Email (Masked)</th>
              <th className="border-b border-r border-[#DDD2C2] px-3 py-2.5">Visiting Customer</th>
              <th className="border-b border-r border-[#DDD2C2] px-3 py-2.5">Status</th>
              <th className="min-w-[180px] border-b border-r border-[#DDD2C2] px-3 py-2.5">Note</th>
              <th className="sticky right-0 border-b border-[#DDD2C2] bg-[#EAE0D2] px-3 py-2.5 text-center">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#E8DFD1] font-medium text-[#1E1E1D]">
            {filteredTasks.map((task, idx) => {
              const client = task.clientInfo || {};
              const isActive = activeTaskId && activeTaskId === task.id;
              const isDone = task.status === 'Completed';
              const rowBg = isActive
                ? 'bg-[#FDF3E7]'
                : idx % 2 === 0
                ? 'bg-white'
                : 'bg-[#FCF9F4]';

              return (
                <tr key={task.id || idx} className={`${rowBg} hover:bg-[#F7EFE4]`}>
                  <td className="border-r border-[#E8DFD1] bg-[#FAF7F2] px-2 py-2 text-center font-mono text-[11px] text-[#595957]">
                    {idx + 1}
                  </td>
                  <td className="whitespace-nowrap border-r border-[#E8DFD1] px-3 py-2 font-mono font-bold text-[#731A15]">
                    {task.listingCode || task.id || '—'}
                  </td>
                  <td className="whitespace-nowrap border-r border-[#E8DFD1] px-3 py-2 font-bold">
                    {task.listingTitle || '—'}
                  </td>
                  <td className="whitespace-nowrap border-r border-[#E8DFD1] px-3 py-2 text-[#595957]">
                    {[task.listingType, [task.locality, task.city].filter(Boolean).join(', ')]
                      .filter(Boolean)
                      .join(' • ') || '—'}
                  </td>
                  <td className="whitespace-nowrap border-r border-[#E8DFD1] px-3 py-2">
                    {client.ownerName || '—'}
                  </td>
                  <td className="whitespace-nowrap border-r border-[#E8DFD1] px-3 py-2 font-mono">
                    {maskPhone(client.ownerPhone)}
                  </td>
                  <td className="whitespace-nowrap border-r border-[#E8DFD1] px-3 py-2 text-[#595957]">
                    {maskEmail(client.ownerEmail)}
                  </td>
                  <td className="whitespace-nowrap border-r border-[#E8DFD1] px-3 py-2">
                    {client.visitingCustomer || '—'}
                  </td>
                  <td className="whitespace-nowrap border-r border-[#E8DFD1] px-3 py-2">
                    <span
                      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                        isDone
                          ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                          : 'border-[#E8DFD1] bg-[#FDF5E6] text-[#9B7B34]'
                      }`}
                    >
                      {task.status || 'Reassigned'}
                    </span>
                  </td>
                  <td className="border-r border-[#E8DFD1] px-3 py-2 text-[#731A15]">
                    {task.note ? (
                      <span className="inline-flex items-start gap-1">
                        <AlertCircle className="mt-0.5 h-3 w-3 shrink-0" />
                        <span>{task.note}</span>
                      </span>
                    ) : (
                      '—'
                    )}
                  </td>
                  <td className={`sticky right-0 border-l border-[#E8DFD1] px-3 py-2 text-center ${rowBg}`}>
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onOpenTask?.(task)}
                        className="inline-flex items-center gap-1 rounded-md bg-[#731A15] px-2.5 py-1 text-[11px] font-bold text-white transition hover:bg-[#5A0311]"
                      >
                        <ExternalLink className="h-3 w-3" />
                        Open
                      </button>
                      {!isDone && onMarkCompleted && (
                        <button
                          type="button"
                          onClick={() => onMarkCompleted(task)}
                          title="Mark Completed"
                          className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1 text-[11px] font-bold text-emerald-700 transition hover:bg-emerald-100"
                        >
                          <CheckCircle2 className="h-3 w-3" />
                          Done
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}