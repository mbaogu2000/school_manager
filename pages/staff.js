const staffStorageKey = 'scholarbase-staff-profiles-v1';
const staffDutyStorageKey = 'scholarbase-staff-duties-v1';
const staffAttendanceStorageKey = 'scholarbase-staff-attendance-v1';

const seedStaff = [
  { id: 'EMP-2026-001', name: 'A. Okafor', role: 'Mathematics Teacher', department: 'Teaching', dob: '1984-05-12', startDate: '2018-09-03', employmentType: 'Full-time', phone: '0803 555 1001', email: 'a.okafor@crestview.example', supervisor: 'Mrs. Adebayo · Principal', emergency: 'Ngozi Okafor · 0803 555 1901', qualifications: 'B.Ed. Mathematics · TRCN registered', address: 'Ikeja, Lagos State', active: true, duties: [{ id: 'emp001-class-register', title: 'Submit SS 2 Science attendance register', schedule: 'Daily · Before first lesson' }, { id: 'emp001-marks', title: 'Enter Mathematics assessment marks', schedule: 'First term · By 11 Dec' }, { id: 'emp001-meeting', title: 'Attend department planning meeting', schedule: 'Wednesday · 2:30 PM' }] },
  { id: 'EMP-2026-002', name: 'M. Bello', role: 'Basic Science Teacher', department: 'Teaching', dob: '1988-11-04', startDate: '2020-01-06', employmentType: 'Full-time', phone: '0803 555 1002', email: 'm.bello@crestview.example', supervisor: 'Mrs. Adebayo · Principal', emergency: 'Sani Bello · 0803 555 1902', qualifications: 'B.Sc. Biology · PGDE', address: 'Yaba, Lagos State', active: true, duties: [{ id: 'emp002-class-register', title: 'Submit JSS 2B attendance register', schedule: 'Daily · Before first lesson' }, { id: 'emp002-lab', title: 'Prepare practical science materials', schedule: 'Weekly · Tuesday' }] },
  { id: 'EMP-2026-003', name: 'E. James', role: 'English Language Teacher', department: 'Teaching', dob: '1990-02-19', startDate: '2021-09-01', employmentType: 'Full-time', phone: '0803 555 1003', email: 'e.james@crestview.example', supervisor: 'Mrs. Adebayo · Principal', emergency: 'Grace James · 0803 555 1903', qualifications: 'B.A. English · TRCN registered', address: 'Surulere, Lagos State', active: true, duties: [{ id: 'emp003-class-register', title: 'Submit Primary 5 attendance register', schedule: 'Daily · Before first lesson' }, { id: 'emp003-reading', title: 'Lead weekly reading circle', schedule: 'Friday · 12:00 PM' }] },
  { id: 'EMP-2026-004', name: 'I. Nwosu', role: 'Chemistry Teacher', department: 'Teaching', dob: '1982-08-29', startDate: '2016-09-05', employmentType: 'Full-time', phone: '0803 555 1004', email: 'i.nwosu@crestview.example', supervisor: 'Mr. Danjuma · Vice Principal', emergency: 'Chika Nwosu · 0803 555 1904', qualifications: 'M.Sc. Chemistry · B.Ed.', address: 'Ogba, Lagos State', active: true, duties: [{ id: 'emp004-lab', title: 'Complete chemistry laboratory safety check', schedule: 'Weekly · Monday' }, { id: 'emp004-marks', title: 'Moderate SS 1 Chemistry assessment', schedule: 'First term · By 10 Dec' }] },
  { id: 'EMP-2026-005', name: 'Mrs. Adebayo', role: 'Principal', department: 'Administration', dob: '1976-03-16', startDate: '2012-01-09', employmentType: 'Full-time', phone: '0803 555 1005', email: 'principal@crestview.example', supervisor: 'School Board', emergency: 'T. Adebayo · 0803 555 1905', qualifications: 'M.Ed. Educational Leadership', address: 'GRA Ikeja, Lagos State', active: true, duties: [{ id: 'emp005-review', title: 'Review weekly attendance exceptions', schedule: 'Weekly · Friday' }, { id: 'emp005-briefing', title: 'Lead staff morning briefing', schedule: 'Daily · 7:30 AM' }] },
  { id: 'EMP-2026-006', name: 'R. Musa', role: 'Accounts Officer', department: 'Administration', dob: '1987-06-08', startDate: '2019-04-15', employmentType: 'Full-time', phone: '0803 555 1006', email: 'r.musa@crestview.example', supervisor: 'Mrs. Adebayo · Principal', emergency: 'A. Musa · 0803 555 1906', qualifications: 'B.Sc. Accounting · ICAN part-qualified', address: 'Maryland, Lagos State', active: true, duties: [{ id: 'emp006-reconcile', title: 'Reconcile daily fee transactions', schedule: 'Daily · 4:00 PM' }, { id: 'emp006-payroll', title: 'Prepare term payroll report', schedule: 'Monthly' }] },
  { id: 'EMP-2026-007', name: 'K. Eze', role: 'ICT Support Officer', department: 'Operations', dob: '1992-09-23', startDate: '2022-02-14', employmentType: 'Full-time', phone: '0803 555 1007', email: 'k.eze@crestview.example', supervisor: 'Mr. Danjuma · Vice Principal', emergency: 'N. Eze · 0803 555 1907', qualifications: 'B.Sc. Computer Science · CompTIA A+', address: 'Ilupeju, Lagos State', active: true, duties: [{ id: 'emp007-check', title: 'Check classroom devices and network', schedule: 'Daily · Before assembly' }, { id: 'emp007-support', title: 'Resolve staff IT support requests', schedule: 'As assigned' }] },
  { id: 'EMP-2026-008', name: 'S. Ibrahim', role: 'School Counsellor', department: 'Student Support', dob: '1985-12-01', startDate: '2020-09-07', employmentType: 'Full-time', phone: '0803 555 1008', email: 's.ibrahim@crestview.example', supervisor: 'Mrs. Adebayo · Principal', emergency: 'M. Ibrahim · 0803 555 1908', qualifications: 'M.Sc. Guidance & Counselling', address: 'Anthony Village, Lagos State', active: true, duties: [{ id: 'emp008-followup', title: 'Complete student support follow-ups', schedule: 'Weekly · Thursday' }, { id: 'emp008-safeguarding', title: 'Submit safeguarding case review', schedule: 'As assigned' }] },
].map((staff) => ({ ...staff, initials: staff.name.split(/\s+/).slice(-1)[0].replace(/[^A-Za-z]/g, '').slice(0, 2).toUpperCase() }));

const rows = document.querySelector('#staff-rows');
const search = document.querySelector('#staff-search');
const departmentFilter = document.querySelector('#staff-department-filter');
const attendanceDate = document.querySelector('#staff-attendance-date');
let selectedStaffId = seedStaff[0].id;

function readJson(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function getStaff() {
  return [...seedStaff, ...readJson(staffStorageKey, [])];
}

function getSelectedStaff() {
  return getStaff().find((staff) => staff.id === selectedStaffId) || getStaff()[0];
}

function localDateValue(date = new Date()) {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function formatDate(value) {
  if (!value) return 'Not provided';
  return new Date(`${value}T00:00:00`).toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' });
}

function makeDirectoryRow(staff) {
  const row = document.createElement('tr');
  row.className = `border-b border-slate-100 last:border-0 ${staff.id === selectedStaffId ? 'bg-emerald-50/60' : ''}`;
  for (const [value, className] of [[staff.name, 'p-3 font-bold text-ink'], [staff.id, 'p-3 text-slate-600'], [staff.role, 'p-3 text-slate-600'], [staff.department, 'p-3 text-slate-600']]) {
    const cell = document.createElement(row.children.length ? 'td' : 'th');
    if (!row.children.length) cell.scope = 'row';
    cell.className = className;
    cell.textContent = value;
    row.append(cell);
  }
  const state = document.createElement('td');
  state.className = `p-3 font-bold ${staff.active ? 'text-emerald-700' : 'text-slate-500'}`;
  state.textContent = staff.active ? 'Active' : 'Inactive';
  row.append(state);
  const actionCell = document.createElement('td');
  actionCell.className = 'p-3';
  const action = document.createElement('button');
  action.type = 'button';
  action.dataset.staffId = staff.id;
  action.className = 'rounded-md px-2.5 py-1.5 font-bold text-emerald-800 hover:bg-emerald-100';
  action.textContent = staff.id === selectedStaffId ? 'Selected' : 'View profile';
  action.setAttribute('aria-label', `View profile for ${staff.name}`);
  actionCell.append(action);
  row.append(actionCell);
  return row;
}

function renderDirectory() {
  const staff = getStaff();
  const query = search.value.trim().toLowerCase();
  const department = departmentFilter.value;
  const filtered = staff.filter((person) => {
    const matchesText = [person.name, person.id, person.role, person.department, person.email].some((value) => value.toLowerCase().includes(query));
    return matchesText && (!department || person.department === department);
  });
  rows.replaceChildren();
  for (const person of filtered) rows.append(makeDirectoryRow(person));
  document.querySelector('#staff-directory-count').textContent = `Showing ${filtered.length} of ${staff.length} staff records`;
  document.querySelector('#staff-total').textContent = String(staff.length);
  document.querySelector('#staff-id-total').textContent = String(staff.filter((person) => person.active).length);
  document.querySelector('#staff-id-pending').textContent = `${staff.filter((person) => !person.active).length} cards pending`;
  updateAttendanceSummary();
}

function getDutyStates(staffId) {
  return readJson(staffDutyStorageKey, {})[staffId] || {};
}

function updateDutyProgress(staff) {
  const duties = staff.duties || [];
  const states = getDutyStates(staff.id);
  const completed = duties.filter((duty) => states[duty.id]).length;
  document.querySelector('#staff-duty-progress').textContent = `${completed} / ${duties.length} complete`;
  document.querySelector('#staff-duty-total').textContent = String(duties.length);
}

function renderDuties(staff) {
  const list = document.querySelector('#staff-duty-list');
  const states = getDutyStates(staff.id);
  list.replaceChildren();
  document.querySelector('#staff-duty-subtitle').textContent = `${staff.duties.length} assigned responsibilities · mark each when completed.`;
  for (const duty of staff.duties) {
    const item = document.createElement('li');
    item.className = 'flex items-start gap-3 py-3';
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = Boolean(states[duty.id]);
    checkbox.className = 'mt-0.5 size-4 shrink-0 accent-emerald-600';
    checkbox.setAttribute('aria-label', `Mark ${duty.title} complete for ${staff.name}`);
    checkbox.addEventListener('change', () => {
      const allStates = readJson(staffDutyStorageKey, {});
      allStates[staff.id] ||= {};
      allStates[staff.id][duty.id] = checkbox.checked;
      if (!writeJson(staffDutyStorageKey, allStates)) return;
      updateDutyProgress(staff);
    });
    const detail = document.createElement('span');
    detail.className = 'min-w-0 flex-1';
    const title = document.createElement('span');
    title.className = `block text-xs font-bold ${checkbox.checked ? 'text-slate-400 line-through' : 'text-ink'}`;
    title.textContent = duty.title;
    const schedule = document.createElement('span');
    schedule.className = 'mt-1 block text-[10px] text-slate-500';
    schedule.textContent = duty.schedule;
    detail.append(title, schedule);
    item.append(checkbox, detail);
    list.append(item);
  }
  updateDutyProgress(staff);
}

function attendanceRecordsFor(staffId) {
  return readJson(staffAttendanceStorageKey, {})[staffId] || {};
}

function updateAttendanceSummary() {
  const staff = getStaff();
  const today = localDateValue();
  const records = readJson(staffAttendanceStorageKey, {});
  let marked = 0;
  let present = 0;
  let absent = 0;
  let late = 0;
  for (const person of staff) {
    const status = records[person.id]?.[today]?.status;
    if (!status) continue;
    marked++;
    if (status === 'present') present++;
    if (status === 'absent') absent++;
    if (status === 'late') late++;
  }
  document.querySelector('#staff-attendance-total').textContent = `${marked} / ${staff.length}`;
  document.querySelector('#staff-attendance-summary').textContent = marked ? `${present} present · ${absent} absent · ${late} late` : 'No staff attendance saved';
}

function renderAttendanceForm(staff) {
  const record = attendanceRecordsFor(staff.id)[attendanceDate.value];
  document.querySelector('#staff-attendance-status').value = record?.status || '';
  document.querySelector('#staff-attendance-note').value = record?.note || '';
  const saveState = document.querySelector('#staff-attendance-save-state');
  saveState.textContent = record ? `Saved · ${formatDate(attendanceDate.value)}` : 'No attendance saved yet';
  saveState.className = `text-xs font-bold ${record ? 'text-emerald-700' : 'text-slate-500'}`;
  renderAttendanceHistory(staff);
}

function renderAttendanceHistory(staff) {
  const records = Object.entries(attendanceRecordsFor(staff.id)).sort(([first], [second]) => second.localeCompare(first));
  const body = document.querySelector('#staff-attendance-history');
  body.replaceChildren();
  document.querySelector('#staff-history-summary').textContent = `${records.length} ${records.length === 1 ? 'record' : 'records'}`;
  if (!records.length) {
    const row = document.createElement('tr');
    const cell = document.createElement('td');
    cell.colSpan = 3;
    cell.className = 'p-4 text-center text-xs text-slate-500';
    cell.textContent = 'No attendance history for this staff member yet.';
    row.append(cell);
    body.append(row);
  }
  for (const [date, record] of records.slice(0, 10)) {
    const row = document.createElement('tr');
    const dateCell = document.createElement('td');
    dateCell.className = 'p-2.5 text-slate-600';
    dateCell.textContent = formatDate(date);
    const statusCell = document.createElement('td');
    statusCell.className = `p-2.5 font-bold ${record.status === 'present' ? 'text-emerald-700' : record.status === 'absent' ? 'text-rose-700' : 'text-amber-700'}`;
    statusCell.textContent = record.status[0].toUpperCase() + record.status.slice(1);
    const noteCell = document.createElement('td');
    noteCell.className = 'max-w-40 truncate p-2.5 text-slate-500';
    noteCell.textContent = record.note || '—';
    row.append(dateCell, statusCell, noteCell);
    body.append(row);
  }
}

function selectStaff(staffId) {
  selectedStaffId = staffId;
  const staff = getSelectedStaff();
  if (!staff) return;
  const initials = staff.name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase();
  const values = {
    'staff-initials': initials,
    'staff-name': staff.name,
    'staff-subtitle': `${staff.id} · ${staff.role}`,
    'staff-profile-id': staff.id,
    'staff-role': staff.role,
    'staff-department': staff.department,
    'staff-employment-type': staff.employmentType,
    'staff-dob': formatDate(staff.dob),
    'staff-start-date': formatDate(staff.startDate),
    'staff-phone': staff.phone,
    'staff-email': staff.email,
    'staff-supervisor': staff.supervisor,
    'staff-emergency': staff.emergency,
    'staff-qualifications': staff.qualifications,
    'staff-address': staff.address,
    'staff-card-initials': initials,
    'staff-card-name': staff.name,
    'staff-card-role': staff.role,
    'staff-card-id': `EMPLOYEE ID ${staff.id}`,
    'staff-card-department': staff.department,
  };
  for (const [id, value] of Object.entries(values)) document.querySelector(`#${id}`).textContent = value || 'Not provided';
  const status = document.querySelector('#staff-profile-status');
  status.textContent = staff.active ? 'Active' : 'Inactive';
  status.className = `rounded-full px-2.5 py-1 text-[10px] font-bold ${staff.active ? 'bg-emerald-50 text-emerald-800' : 'bg-slate-100 text-slate-700'}`;
  document.querySelector('#staff-card-status').textContent = staff.active ? 'Active' : 'Inactive';
  document.querySelector('#staff-card-status-message').textContent = '';
  renderDuties(staff);
  renderAttendanceForm(staff);
  renderDirectory();
}

function saveAttendance() {
  const statusInput = document.querySelector('#staff-attendance-status');
  if (!statusInput.value) {
    statusInput.focus();
    document.querySelector('#staff-attendance-save-state').textContent = 'Select Present, Absent, or Late';
    document.querySelector('#staff-attendance-save-state').className = 'text-xs font-bold text-rose-700';
    return;
  }
  const allRecords = readJson(staffAttendanceStorageKey, {});
  allRecords[selectedStaffId] ||= {};
  allRecords[selectedStaffId][attendanceDate.value] = {
    status: statusInput.value,
    note: document.querySelector('#staff-attendance-note').value.trim(),
    savedAt: new Date().toISOString(),
  };
  if (!writeJson(staffAttendanceStorageKey, allRecords)) {
    document.querySelector('#staff-attendance-save-state').textContent = 'Could not save in this browser';
    document.querySelector('#staff-attendance-save-state').className = 'text-xs font-bold text-rose-700';
    return;
  }
  selectStaff(selectedStaffId);
}

function registerStaff(event) {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget).entries());
  const customStaff = readJson(staffStorageKey, []);
  const id = `EMP-2026-${String(seedStaff.length + customStaff.length + 1).padStart(3, '0')}`;
  const staff = {
    id,
    name: String(data.name).trim(),
    role: String(data.role).trim(),
    department: String(data.department),
    dob: String(data.dob),
    startDate: String(data.startDate),
    employmentType: String(data.employmentType),
    phone: String(data.phone).trim(),
    email: String(data.email).trim(),
    emergency: String(data.emergency).trim(),
    supervisor: String(data.supervisor).trim() || 'Not assigned',
    qualifications: String(data.qualifications).trim() || 'Not provided',
    address: String(data.address).trim() || 'Not provided',
    active: true,
    duties: [
      { id: `${id}-attendance`, title: 'Submit daily attendance record', schedule: 'Daily · Before first lesson' },
      { id: `${id}-planning`, title: 'Complete assigned department tasks', schedule: 'Weekly · As scheduled' },
    ],
  };
  if (!writeJson(staffStorageKey, [...customStaff, staff])) {
    document.querySelector('#staff-form-status').textContent = 'Could not save this staff profile in the current browser.';
    return;
  }
  document.querySelector('#staff-dialog').close();
  document.querySelector('#staff-form').reset();
  selectedStaffId = id;
  renderDirectory();
  selectStaff(id);
}

rows.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-staff-id]');
  if (button) selectStaff(button.dataset.staffId);
});
search.addEventListener('input', renderDirectory);
departmentFilter.addEventListener('change', renderDirectory);
attendanceDate.addEventListener('change', () => renderAttendanceForm(getSelectedStaff()));
document.querySelector('#save-staff-attendance').addEventListener('click', saveAttendance);
for (const button of document.querySelectorAll('[data-attendance-quick]')) {
  button.addEventListener('click', () => {
    document.querySelector('#staff-attendance-status').value = button.dataset.attendanceQuick;
    saveAttendance();
  });
}
document.querySelector('#open-staff-form').addEventListener('click', () => document.querySelector('#staff-dialog').showModal());
document.querySelector('#close-staff-form').addEventListener('click', () => document.querySelector('#staff-dialog').close());
document.querySelector('#cancel-staff-form').addEventListener('click', () => document.querySelector('#staff-dialog').close());
document.querySelector('#staff-form').addEventListener('submit', registerStaff);
document.querySelector('#copy-staff-id').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(getSelectedStaff().id);
    document.querySelector('#staff-card-status-message').textContent = 'Employee ID copied.';
  } catch {
    document.querySelector('#staff-card-status-message').textContent = 'Clipboard access is unavailable in this browser.';
  }
});
document.querySelector('#print-staff-id').addEventListener('click', () => window.print());

attendanceDate.value = localDateValue();
renderDirectory();
selectStaff(selectedStaffId);
