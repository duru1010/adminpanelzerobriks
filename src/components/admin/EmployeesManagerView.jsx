import React, { useState } from 'react';
import {
  TEAM_LEADERS,
  getEmployees,
  createEmployeeAccount,
  updateEmployeeTl,
  toggleEmployeeActive,
} from '../../services/authService';

export default function EmployeesManagerView({ onLog }) {
  const [employees, setEmployees] = useState(() => getEmployees());
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [assignedTlId, setAssignedTlId] = useState(TEAM_LEADERS[0].id);
  const [error, setError] = useState('');

  const refresh = () => setEmployees(getEmployees());

  const handleCreate = (e) => {
    e.preventDefault();
    setError('');
    const res = createEmployeeAccount({ name, email, password, assignedTlId });
    if (!res.ok) return setError(res.error);

    const tl = TEAM_LEADERS.find((t) => t.id === assignedTlId);
    onLog?.('EMPLOYEE_CREATED', `${res.employee.email} assigned to TL ${tl?.name || assignedTlId}`);
    setName('');
    setEmail('');
    setPassword('');
    setOpen(false);
    refresh();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between rounded-xl border border-[#E8DFD1] bg-white p-3">
        <span className="text-sm font-medium text-[#2B1D1B]">
          Employee Portal Credentials & TL Mapping
        </span>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-lg bg-[#731A15] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5B1410]"
        >
          + Add Employee
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[#E8DFD1] bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#E8DFD1] bg-[#FAF7F2] text-xs uppercase text-[#6E5C54]">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email ID</th>
              <th className="px-4 py-3">Assigned TL</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1EBE2]">
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td className="px-4 py-3 font-medium text-[#731A15]">{emp.id}</td>
                <td className="px-4 py-3">{emp.name}</td>
                <td className="px-4 py-3">{emp.email}</td>
                <td className="px-4 py-3">
                  <select
                    value={emp.assignedTlId}
                    onChange={(e) => {
                      updateEmployeeTl(emp.id, e.target.value);
                      onLog?.('TL_ASSIGNED', `${emp.email} -> ${e.target.value}`);
                      refresh();
                    }}
                    className="rounded border border-[#E8DFD1] bg-[#FAF7F2] px-2 py-1 text-xs"
                  >
                    {TEAM_LEADERS.map((tl) => (
                      <option key={tl.id} value={tl.id}>
                        {tl.name}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-3 text-xs">
                  {emp.active ? 'Active' : 'Disabled'}
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => {
                      toggleEmployeeActive(emp.id);
                      refresh();
                    }}
                    className="rounded border border-[#E8DFD1] px-2.5 py-1 text-xs"
                  >
                    {emp.active ? 'Disable' : 'Enable'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form
            onSubmit={handleCreate}
            className="w-full max-w-md space-y-3 rounded-2xl border border-[#E8DFD1] bg-white p-6"
          >
            <h3 className="text-base font-bold text-[#731A15]">Create Employee Login</h3>
            <input
              type="text"
              required
              placeholder="Employee Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-[#E8DFD1] bg-[#FAF7F2] px-3 py-2 text-sm"
            />
            <input
              type="email"
              required
              placeholder="Email ID"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-[#E8DFD1] bg-[#FAF7F2] px-3 py-2 text-sm"
            />
            <input
              type="password"
              required
              minLength={6}
              placeholder="Password (min 6 chars)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-[#E8DFD1] bg-[#FAF7F2] px-3 py-2 text-sm"
            />
            <select
              value={assignedTlId}
              onChange={(e) => setAssignedTlId(e.target.value)}
              className="w-full rounded-lg border border-[#E8DFD1] bg-[#FAF7F2] px-3 py-2 text-sm"
            >
              {TEAM_LEADERS.map((tl) => (
                <option key={tl.id} value={tl.id}>
                  TL: {tl.name}
                </option>
              ))}
            </select>
            {error && <p className="text-xs text-red-700">{error}</p>}
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg border border-[#E8DFD1] px-3 py-1.5 text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#731A15] px-4 py-1.5 text-xs font-semibold text-white"
              >
                Save & Enable Login
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}