// // const STORAGE_KEY = 'zerobriks_reassigned_tasks_v1';

// // export function loadReassignedTasks() {
// //   try {
// //     const raw = localStorage.getItem(STORAGE_KEY);
// //     return raw ? JSON.parse(raw) : [];
// //   } catch {
// //     return [];
// //   }
// // }

// // export function saveReassignedTasks(tasks) {
// //   try {
// //     localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
// //   } catch {
// //     // Ignore storage quota/restriction errors
// //   }
// //   window.dispatchEvent(
// //     new CustomEvent('zerobriks:reassignments-updated', { detail: tasks })
// //   );
// // }

// // export function upsertReassignedTask({
// //   listing,
// //   employee,
// //   assignedBy = 'Admin',
// //   note = '',
// // }) {
// //   const existing = loadReassignedTasks();
// //   const listingId = listing.id || listing.code || listing.listingCode;

// //   const entry = {
// //     id: `REASS-${listingId}-${Date.now()}`,
// //     listingId,
// //     listingCode: listing.code || listing.listingCode || listingId,
// //     listingTitle:
// //       listing.title ||
// //       [listing.configuration, listing.projectName || listing.societyName]
// //         .filter(Boolean)
// //         .join(' • ') ||
// //       'Property Listing',
// //     listingType: listing.listingType || 'For Sale',
// //     city: listing.city || '',
// //     locality: listing.locality || '',
// //     clientInfo: {
// //       ownerName:
// //         listing.ownerName ||
// //         listing.raw?.ownerName ||
// //         listing.visitingCustomerName ||
// //         'Client / Owner',
// //       ownerPhone: listing.ownerPhone || listing.raw?.ownerPhone || '—',
// //       ownerEmail: listing.ownerEmail || listing.raw?.ownerEmail || '—',
// //       visitingCustomer:
// //         listing.visitingCustomerName ||
// //         listing.raw?.visitingCustomerName ||
// //         '—',
// //     },
// //     employeeId: employee.id,
// //     employeeName: employee.name || employee.email,
// //     employeeEmail: (employee.email || '').toLowerCase(),
// //     assignedBy,
// //     note,
// //     status: 'Reassigned',
// //     reassignedAt: new Date().toISOString(),
// //     completedAt: null,
// //     completedBy: null,
// //   };

// //   const next = [entry, ...existing.filter((t) => t.listingId !== listingId)];
// //   saveReassignedTasks(next);
// //   return entry;
// // }

// // export function markReassignedTaskCompleted({
// //   taskId,
// //   listingId,
// //   completedBy = 'Admin',
// // }) {
// //   const existing = loadReassignedTasks();
// //   const completedAt = new Date().toISOString();
// //   let updatedTask = null;

// //   const next = existing.map((task) => {
// //     const matches =
// //       (taskId && task.id === taskId) ||
// //       (listingId && task.listingId === listingId);
// //     if (!matches) return task;

// //     updatedTask = {
// //       ...task,
// //       status: 'Completed',
// //       completedAt,
// //       completedBy,
// //     };
// //     return updatedTask;
// //   });

// //   saveReassignedTasks(next);
// //   return updatedTask;
// // }


// export const REASSIGNED_TASKS_STORAGE_KEY = 'zerobriks_reassigned_tasks_v1';
// export const REASSIGNMENTS_UPDATED_EVENT = 'zerobriks:reassignments-updated';

// export function maskPhone(phone) {
//   if (!phone || phone === '—') return '—';
//   const digits = String(phone).replace(/\D/g, '');
//   if (digits.length < 4) return '****';
//   if (digits.length <= 6) {
//     return `${digits.slice(0, 2)}${'*'.repeat(digits.length - 2)}`;
//   }
//   return `${digits.slice(0, 4)}${'*'.repeat(Math.max(2, digits.length - 6))}${digits.slice(-2)}`;
// }

// export function maskEmail(email) {
//   if (!email || email === '—' || !String(email).includes('@')) return '—';
//   const [local, domain] = String(email).trim().split('@');
//   if (!local || !domain) return '—';
//   const start = local.slice(0, 2);
//   const end = local.length > 3 ? local.slice(-1) : '';
//   const stars = '*'.repeat(Math.max(2, local.length - start.length - end.length));
//   return `${start}${stars}${end}@${domain}`;
// }

// export function loadReassignedTasks() {
//   try {
//     const raw = localStorage.getItem(REASSIGNED_TASKS_STORAGE_KEY);
//     const parsed = raw ? JSON.parse(raw) : [];
//     return Array.isArray(parsed) ? parsed : [];
//   } catch {
//     return [];
//   }
// }

// export function saveReassignedTasks(tasks, meta = {}) {
//   try {
//     localStorage.setItem(REASSIGNED_TASKS_STORAGE_KEY, JSON.stringify(tasks));
//   } catch {
//     // Ignore storage quota/restriction errors
//   }
//   window.dispatchEvent(
//     new CustomEvent(REASSIGNMENTS_UPDATED_EVENT, {
//       detail: { tasks, ...meta },
//     })
//   );
// }

// export function upsertReassignedTask({
//   listing,
//   employee,
//   assignedBy = 'Admin',
//   note = '',
// }) {
//   const existing = loadReassignedTasks();
//   const listingId = listing.id || listing.code || listing.listingCode;

//   const rawPhone =
//     listing.ownerPhone || listing.raw?.ownerPhone || listing.phone || '';
//   const rawEmail =
//     listing.ownerEmail || listing.raw?.ownerEmail || listing.email || '';

//   const entry = {
//     id: `REASS-${listingId}-${Date.now()}`,
//     listingId,
//     listingCode: listing.code || listing.listingCode || listingId,
//     listingTitle:
//       listing.title ||
//       [listing.configuration, listing.projectName || listing.societyName]
//         .filter(Boolean)
//         .join(' • ') ||
//       'Property Listing',
//     listingType: listing.listingType || 'For Sale',
//     city: listing.city || '',
//     locality: listing.locality || '',
//     clientInfo: {
//       ownerName:
//         listing.ownerName ||
//         listing.raw?.ownerName ||
//         listing.visitingCustomerName ||
//         'Client / Owner',
//       ownerPhone: rawPhone || '—',
//       ownerEmail: rawEmail || '—',
//       visitingCustomer:
//         listing.visitingCustomerName ||
//         listing.raw?.visitingCustomerName ||
//         '—',
//     },
//     employeeId: String(employee.id || '').trim(),
//     employeeName: employee.name || employee.email,
//     employeeEmail: String(employee.email || '').trim().toLowerCase(),
//     assignedBy,
//     note,
//     status: 'Reassigned',
//     reassignedAt: new Date().toISOString(),
//     completedAt: null,
//     completedBy: null,
//   };

//   const next = [entry, ...existing.filter((t) => t.listingId !== listingId)];
//   saveReassignedTasks(next, {
//     listingId,
//     employeeId: entry.employeeId,
//     employeeEmail: entry.employeeEmail,
//   });
//   return entry;
// }

// export function markReassignedTaskCompleted({
//   taskId,
//   listingId,
//   completedBy = 'Admin',
// }) {
//   const existing = loadReassignedTasks();
//   const completedAt = new Date().toISOString();
//   let updatedTask = null;

//   const next = existing.map((task) => {
//     const matches =
//       (taskId && task.id === taskId) ||
//       (listingId && task.listingId === listingId);
//     if (!matches) return task;

//     updatedTask = {
//       ...task,
//       status: 'Completed',
//       completedAt,
//       completedBy,
//     };
//     return updatedTask;
//   });

//   saveReassignedTasks(next, {
//     listingId: updatedTask?.listingId || listingId,
//     status: 'Completed',
//   });
//   return updatedTask;
// }



import * as XLSX from 'xlsx';

export const REASSIGNED_TASKS_STORAGE_KEY = 'zerobriks_reassigned_tasks_v1';
export const REASSIGNMENTS_UPDATED_EVENT = 'zerobriks:reassignments-updated';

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

export function loadReassignedTasks() {
  try {
    const raw = localStorage.getItem(REASSIGNED_TASKS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveReassignedTasks(tasks, meta = {}) {
  try {
    localStorage.setItem(REASSIGNED_TASKS_STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Ignore storage quota/restriction errors
  }
  window.dispatchEvent(
    new CustomEvent(REASSIGNMENTS_UPDATED_EVENT, {
      detail: { tasks, ...meta },
    })
  );
}

export function upsertReassignedTask({
  listing,
  employee,
  assignedBy = 'Admin',
  note = '',
}) {
  const existing = loadReassignedTasks();
  const listingId = listing.id || listing.code || listing.listingCode;

  const rawPhone =
    listing.ownerPhone || listing.raw?.ownerPhone || listing.phone || '';
  const rawEmail =
    listing.ownerEmail || listing.raw?.ownerEmail || listing.email || '';

  const entry = {
    id: `REASS-${listingId}-${Date.now()}`,
    listingId,
    listingCode: listing.code || listing.listingCode || listingId,
    listingTitle:
      listing.title ||
      [listing.configuration, listing.projectName || listing.societyName]
        .filter(Boolean)
        .join(' • ') ||
      'Property Listing',
    listingType: listing.listingType || 'For Sale',
    city: listing.city || '',
    locality: listing.locality || '',
    clientInfo: {
      ownerName:
        listing.ownerName ||
        listing.raw?.ownerName ||
        listing.visitingCustomerName ||
        'Client / Owner',
      ownerPhone: rawPhone || '—',
      ownerEmail: rawEmail || '—',
      visitingCustomer:
        listing.visitingCustomerName ||
        listing.raw?.visitingCustomerName ||
        '—',
    },
    employeeId: String(employee.id || '').trim(),
    employeeName: employee.name || employee.email,
    employeeEmail: String(employee.email || '').trim().toLowerCase(),
    assignedBy,
    note,
    status: 'Reassigned',
    reassignedAt: new Date().toISOString(),
    completedAt: null,
    completedBy: null,
  };

  const next = [entry, ...existing.filter((t) => t.listingId !== listingId)];
  saveReassignedTasks(next, {
    listingId,
    employeeId: entry.employeeId,
    employeeEmail: entry.employeeEmail,
  });
  return entry;
}

export function markReassignedTaskCompleted({
  taskId,
  listingId,
  completedBy = 'Admin',
}) {
  const existing = loadReassignedTasks();
  const completedAt = new Date().toISOString();
  let updatedTask = null;

  const next = existing.map((task) => {
    const matches =
      (taskId && task.id === taskId) ||
      (listingId && task.listingId === listingId);
    if (!matches) return task;

    updatedTask = {
      ...task,
      status: 'Completed',
      completedAt,
      completedBy,
    };
    return updatedTask;
  });

  saveReassignedTasks(next, {
    listingId: updatedTask?.listingId || listingId,
    status: 'Completed',
  });
  return updatedTask;
}

export function formatReassignedTaskForExcel(task) {
  const location = [task.locality, task.city].filter(Boolean).join(', ');
  return {
    'Task ID': task.id || '',
    'Listing Code': task.listingCode || task.listingId || '',
    'Listing Title': task.listingTitle || '',
    'Listing Type': task.listingType || '',
    Location: location || '—',
    Status: task.status || '',
    'Client Name': task.clientInfo?.ownerName || '—',
    'Client Phone (Masked)': maskPhone(task.clientInfo?.ownerPhone),
    'Client Email (Masked)': maskEmail(task.clientInfo?.ownerEmail),
    'Visiting Customer': task.clientInfo?.visitingCustomer || '—',
    'Employee ID': task.employeeId || '',
    'Employee Name': task.employeeName || '',
    'Employee Email (Masked)': maskEmail(task.employeeEmail),
    'Assigned By': task.assignedBy || '',
    Note: task.note || '',
    'Reassigned At': task.reassignedAt || '',
    'Completed At': task.completedAt || '',
    'Completed By': task.completedBy || '',
  };
}

export function exportReassignedTasksToExcel(
  tasks = loadReassignedTasks(),
  filename = `zerobriks_reassigned_tasks_${new Date().toISOString().slice(0, 10)}.xlsx`
) {
  const rows = (Array.isArray(tasks) ? tasks : []).map(formatReassignedTaskForExcel);

  const worksheet = XLSX.utils.json_to_sheet(
    rows.length
      ? rows
      : [
          formatReassignedTaskForExcel({
            id: '',
            listingCode: '',
            listingTitle: 'No reassigned tasks',
            clientInfo: {},
          }),
        ]
  );

  const headers = Object.keys(formatReassignedTaskForExcel({ clientInfo: {} }));
  worksheet['!cols'] = headers.map((header) => {
    const maxCellLen = rows.reduce(
      (max, row) => Math.max(max, String(row[header] ?? '').length),
      header.length
    );
    return { wch: Math.min(Math.max(maxCellLen + 4, 14), 42) };
  });

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Reassigned Tasks');
  XLSX.writeFile(workbook, filename);
}