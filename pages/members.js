const memberStorageKey = 'scholarbase-member-profiles-v1';
const dutyStorageKey = 'scholarbase-member-duties-v1';
const attendanceStorageKey = 'scholarbase-teacher-attendance-v1';
const schoolYearEnd = '31 July 2027';

function createProfile(id, name, className, guardian, index, details = {}) {
  const initials = name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
  return {
    id,
    name,
    className,
    guardian,
    dob: details.dob || `200${8 + (index % 5)}-${String((index % 12) + 1).padStart(2, '0')}-${String((index % 25) + 1).padStart(2, '0')}`,
    gender: details.gender || (index % 2 ? 'Female' : 'Male'),
    admission: details.admission || '05 September 2023',
    house: details.house || ['Emerald', 'Cobalt', 'Gold', 'Coral'][index % 4],
    guardianPhone: details.guardianPhone || `0803 555 ${String(1200 + index).slice(-4)}`,
    guardianEmail: details.guardianEmail || `${guardian.toLowerCase().replace(/[^a-z0-9]+/g, '.')}@example.ng`,
    address: details.address || `${12 + index} Unity Close, Ikeja, Lagos State`,
    emergency: details.emergency || `${guardian} · ${details.guardianPhone || `0803 555 ${String(1200 + index).slice(-4)}`}`,
    health: details.health || 'No information provided',
    cardStatus: details.cardStatus || (index === 2 ? 'Print pending' : 'Active'),
    duties: details.duties || [
      { id: `${id}-duty-care`, title: 'Keep classroom and desk tidy', schedule: 'Daily · Before dismissal' },
      { id: `${id}-duty-rotation`, title: index % 2 ? 'Return shared learning materials' : 'Support class materials monitor', schedule: 'Weekly · Friday' },
    ],
    initials,
  };
}

const seedStudents = [
  createProfile('STU-2026-104', 'Chinedu Adeyemi', 'SS 2 Science', 'Mrs. Adeyemi', 0, { dob: '2009-03-14', gender: 'Male', guardianPhone: '0803 555 2104', guardianEmail: 'adele.ade@sample.ng', address: '14 Unity Close, Ikeja, Lagos State', health: 'No known condition reported', duties: [{ id: 'stu104-class-rep', title: 'Class representative', schedule: 'Daily · Class liaison' }, { id: 'stu104-lab-monitor', title: 'Science laboratory monitor', schedule: 'Weekly · Practical sessions' }] }),
  createProfile('STU-2026-087', 'Zainab Abdullahi', 'SS 2 Science', 'Mr. Abdullahi', 1, { dob: '2009-07-22', gender: 'Female', guardianPhone: '0803 555 2087', guardianEmail: 'abdullahi.parent@example.ng', health: 'No information provided' }),
  createProfile('STU-2026-118', 'Emeka Nwosu', 'SS 2 Science', 'Mrs. Nwosu', 2, { gender: 'Male' }),
  createProfile('STU-2026-095', 'David Olatunji', 'SS 2 Science', 'Mr. Olatunji', 3, { gender: 'Male' }),
  createProfile('STU-2026-131', 'Amina Yusuf', 'SS 2 Science', 'Mrs. Yusuf', 4),
  createProfile('STU-2026-142', 'Tunde Balogun', 'SS 2 Science', 'Mr. Balogun', 5),
  createProfile('STU-2026-203', 'Zainab Abdullahi', 'JSS 2B', 'Mr. Abdullahi', 6, { dob: '2011-07-22', gender: 'Female' }),
  createProfile('STU-2026-215', 'Emeka Okoro', 'JSS 2B', 'Mrs. Okoro', 7, { gender: 'Male' }),
  createProfile('STU-2026-229', 'Fatima Sule', 'JSS 2B', 'Mrs. Sule', 8),
  createProfile('STU-2026-237', 'Samuel James', 'JSS 2B', 'Mr. James', 9, { gender: 'Male' }),
  createProfile('STU-2026-248', 'Grace Nwankwo', 'JSS 2B', 'Mrs. Nwankwo', 10),
  createProfile('STU-2026-311', 'Tobi Adeyemi', 'Primary 5', 'Mrs. Adeyemi', 11, { dob: '2014-02-11', gender: 'Male' }),
  createProfile('STU-2026-325', 'Aisha Danjuma', 'Primary 5', 'Mrs. Danjuma', 12),
  createProfile('STU-2026-332', 'Kelechi Eze', 'Primary 5', 'Mr. Eze', 13, { gender: 'Male' }),
  createProfile('STU-2026-346', 'Mariam Bello', 'Primary 5', 'Mrs. Bello', 14),
  createProfile('STU-2026-358', 'Peter Okafor', 'Primary 5', 'Mr. Okafor', 15, { gender: 'Male' }),
];

const memberRows = document.querySelector('#member-rows');
const searchInput = document.querySelector('#member-search');
const classFilter = document.querySelector('#class-filter');
const registerDialog = document.querySelector('#register-dialog');
const registerForm = document.querySelector('#register-form');
let selectedStudentId = seedStudents[0].id;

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

function getStudents() {
  const customStudents = readJson(memberStorageKey, []);
  return [...seedStudents, ...customStudents];
}

function getSelectedStudent() {
  return getStudents().find((student) => student.id === selectedStudentId) || getStudents()[0];
}

function initialsFor(name) {
  return name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
}

function makeDirectoryRow(student) {
  const row = document.createElement('tr');
  row.className = `border-b border-slate-100 last:border-0 ${student.id === selectedStudentId ? 'bg-emerald-50/60' : ''}`;
  const name = document.createElement('th');
  name.scope = 'row';
  name.className = 'p-3 font-bold text-ink';
  name.textContent = student.name;
  row.append(name);
  for (const value of [student.id, student.className, student.guardian]) {
    const cell = document.createElement('td');
    cell.className = 'p-3 text-slate-600';
    cell.textContent = value;
    row.append(cell);
  }
  const cardStatus = document.createElement('td');
  cardStatus.className = `p-3 font-bold ${student.cardStatus === 'Active' ? 'text-emerald-700' : 'text-amber-700'}`;
  cardStatus.textContent = student.cardStatus;
  row.append(cardStatus);
  const actionCell = document.createElement('td');
  actionCell.className = 'p-3';
  const action = document.createElement('button');
  action.type = 'button';
  action.dataset.profileId = student.id;
  action.className = 'rounded-md px-2.5 py-1.5 font-bold text-emerald-800 hover:bg-emerald-100';
  action.textContent = student.id === selectedStudentId ? 'Selected' : 'View profile';
  action.setAttribute('aria-label', `View profile for ${student.name}`);
  actionCell.append(action);
  row.append(actionCell);
  return row;
}

function renderDirectory() {
  const students = getStudents();
  const query = searchInput.value.trim().toLowerCase();
  const selectedClass = classFilter.value;
  const filtered = students.filter((student) => {
    const matchesQuery = [student.name, student.id, student.guardian, student.guardianPhone].some((value) => value.toLowerCase().includes(query));
    return matchesQuery && (!selectedClass || student.className === selectedClass);
  });
  memberRows.replaceChildren();
  for (const student of filtered) memberRows.append(makeDirectoryRow(student));
  document.querySelector('#directory-count').textContent = `Showing ${filtered.length} of ${students.length} student records`;
  document.querySelector('#student-total').textContent = String(students.length);
  document.querySelector('#id-active-total').textContent = String(students.filter((student) => student.cardStatus === 'Active').length);
  document.querySelector('#id-pending-total').textContent = `${students.filter((student) => student.cardStatus !== 'Active').length} cards pending`;
  document.querySelector('#attendance-record-total').textContent = String(Object.keys(readJson(attendanceStorageKey, {})).length);
}

function putText(id, value) {
  document.querySelector(`#${id}`).textContent = value || 'Not provided';
}

function getDutyStates(studentId) {
  return readJson(dutyStorageKey, {})[studentId] || {};
}

function renderDuties(student) {
  const list = document.querySelector('#duty-list');
  const states = getDutyStates(student.id);
  const duties = student.duties || [];
  list.replaceChildren();
  document.querySelector('#duty-subtitle').textContent = duties.length ? `${duties.length} assigned responsibilities · mark each when completed.` : 'No duties assigned to this student.';
  if (!duties.length) {
    const empty = document.createElement('li');
    empty.className = 'py-4 text-xs text-slate-500';
    empty.textContent = 'The class teacher has not assigned a task yet.';
    list.append(empty);
  }
  for (const duty of duties) {
    const item = document.createElement('li');
    item.className = 'flex items-start gap-3 py-3';
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = Boolean(states[duty.id]);
    checkbox.className = 'mt-0.5 size-4 shrink-0 accent-emerald-600';
    checkbox.dataset.dutyId = duty.id;
    checkbox.setAttribute('aria-label', `Mark ${duty.title} complete for ${student.name}`);
    checkbox.addEventListener('change', () => {
      const allStates = readJson(dutyStorageKey, {});
      allStates[student.id] ||= {};
      allStates[student.id][duty.id] = checkbox.checked;
      if (!writeJson(dutyStorageKey, allStates)) return;
      updateDutyProgress(student);
    });
    const description = document.createElement('span');
    description.className = 'min-w-0 flex-1';
    const title = document.createElement('span');
    title.className = `block text-xs font-bold ${checkbox.checked ? 'text-slate-400 line-through' : 'text-ink'}`;
    title.textContent = duty.title;
    const schedule = document.createElement('span');
    schedule.className = 'mt-1 block text-[10px] text-slate-500';
    schedule.textContent = duty.schedule;
    description.append(title, schedule);
    item.append(checkbox, description);
    list.append(item);
  }
  updateDutyProgress(student);
}

function updateDutyProgress(student) {
  const states = getDutyStates(student.id);
  const duties = student.duties || [];
  const completed = duties.filter((duty) => states[duty.id]).length;
  document.querySelector('#duty-progress').textContent = `${completed} / ${duties.length} complete`;
  document.querySelector('#duty-total').textContent = String(duties.length);
}

function getAttendanceForStudent(studentId) {
  const records = readJson(attendanceStorageKey, {});
  const history = [];
  for (const [context, record] of Object.entries(records)) {
    const [date, className] = context.split('|');
    const studentRecord = record.students?.[studentId];
    if (studentRecord) history.push({ date, className, ...studentRecord });
  }
  return history.sort((first, second) => second.date.localeCompare(first.date));
}

function renderAttendanceHistory(student) {
  const history = getAttendanceForStudent(student.id);
  const period = document.querySelector('#attendance-period').value;
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - 30);
  const filtered = period === 'all'
    ? history
    : history.filter((record) => new Date(`${record.date}T00:00:00`) >= cutoff);
  const totals = { present: 0, absent: 0, late: 0 };
  for (const record of filtered) if (totals[record.status] !== undefined) totals[record.status]++;
  putText('history-present', String(totals.present));
  putText('history-absent', String(totals.absent));
  putText('history-late', String(totals.late));
  document.querySelector('#attendance-profile-subtitle').textContent = `${filtered.length} saved attendance ${filtered.length === 1 ? 'record' : 'records'} for ${student.className}.`;

  const body = document.querySelector('#attendance-history-rows');
  body.replaceChildren();
  if (!filtered.length) {
    const row = document.createElement('tr');
    const cell = document.createElement('td');
    cell.colSpan = 4;
    cell.className = 'p-4 text-center text-xs text-slate-500';
    cell.textContent = 'No attendance records for this student in the selected period.';
    row.append(cell);
    body.append(row);
  }
  for (const record of filtered.slice(0, 12)) {
    const row = document.createElement('tr');
    const formattedDate = new Date(`${record.date}T00:00:00`).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
    for (const value of [formattedDate, record.className]) {
      const cell = document.createElement('td');
      cell.className = 'p-2.5 text-slate-600';
      cell.textContent = value;
      row.append(cell);
    }
    const status = document.createElement('td');
    status.className = `p-2.5 font-bold ${record.status === 'present' ? 'text-emerald-700' : record.status === 'absent' ? 'text-rose-700' : 'text-amber-700'}`;
    status.textContent = record.status[0].toUpperCase() + record.status.slice(1);
    row.append(status);
    const note = document.createElement('td');
    note.className = 'max-w-40 truncate p-2.5 text-slate-500';
    note.textContent = record.note || '—';
    row.append(note);
    body.append(row);
  }
}

function selectStudent(studentId) {
  selectedStudentId = studentId;
  const student = getSelectedStudent();
  if (!student) return;
  const initials = initialsFor(student.name);
  putText('profile-initials', initials);
  putText('profile-name', student.name);
  putText('profile-subtitle', `${student.id} · ${student.className}`);
  putText('profile-dob', student.dob);
  putText('profile-gender', student.gender);
  putText('profile-admission', student.admission);
  putText('profile-house', student.house);
  putText('profile-guardian', student.guardian);
  putText('profile-phone', student.guardianPhone);
  putText('profile-email', student.guardianEmail);
  putText('profile-address', student.address);
  putText('profile-emergency', student.emergency);
  putText('profile-health', student.health);
  putText('card-initials', initials);
  putText('card-name', student.name);
  putText('card-class', `Class ${student.className}`);
  putText('card-id', `STUDENT ID ${student.id}`);
  putText('card-expiry', `Valid through ${schoolYearEnd}`);
  putText('card-status', student.cardStatus === 'Active' ? 'Active' : 'Print pending');
  document.querySelector('#card-status').className = `rounded-full px-2.5 py-1 text-[10px] font-bold ${student.cardStatus === 'Active' ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800'}`;
  document.querySelector('#profile-status').textContent = student.cardStatus === 'Active' ? 'Enrolled' : 'Needs ID';
  document.querySelector('#profile-status').className = `rounded-full px-2.5 py-1 text-[10px] font-bold ${student.cardStatus === 'Active' ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800'}`;
  document.querySelector('#card-action-status').textContent = '';
  renderDuties(student);
  renderAttendanceHistory(student);
  renderDirectory();
}

function registerStudent(event) {
  event.preventDefault();
  const formData = new FormData(registerForm);
  const name = String(formData.get('name')).trim();
  const guardian = String(formData.get('guardian')).trim();
  const customStudents = readJson(memberStorageKey, []);
  const sequence = 400 + seedStudents.length + customStudents.length;
  const id = `STU-2026-${sequence}`;
  const newStudent = createProfile(id, name, String(formData.get('className')), guardian, sequence, {
    dob: String(formData.get('dob')),
    gender: 'Not recorded',
    admission: new Date().toLocaleDateString(undefined, { day: '2-digit', month: 'long', year: 'numeric' }),
    guardianPhone: String(formData.get('phone')).trim(),
    guardianEmail: String(formData.get('email')).trim() || 'Not provided',
    address: 'Not provided',
    emergency: `${guardian} · ${String(formData.get('phone')).trim()}`,
    health: 'No information provided',
    cardStatus: 'Print pending',
    duties: [],
  });
  if (!writeJson(memberStorageKey, [...customStudents, newStudent])) {
    document.querySelector('#register-status').textContent = 'Could not save this profile in the current browser.';
    return;
  }
  registerDialog.close();
  registerForm.reset();
  document.querySelector('#register-status').textContent = '';
  selectedStudentId = id;
  renderDirectory();
  selectStudent(id);
}

memberRows.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-profile-id]');
  if (button) selectStudent(button.dataset.profileId);
});
searchInput.addEventListener('input', renderDirectory);
classFilter.addEventListener('change', renderDirectory);
document.querySelector('#attendance-period').addEventListener('change', () => renderAttendanceHistory(getSelectedStudent()));
document.querySelector('#open-register').addEventListener('click', () => registerDialog.showModal());
document.querySelector('#close-register').addEventListener('click', () => registerDialog.close());
document.querySelector('#cancel-register').addEventListener('click', () => registerDialog.close());
registerForm.addEventListener('submit', registerStudent);
document.querySelector('#copy-student-id').addEventListener('click', async () => {
  const student = getSelectedStudent();
  if (!student) return;
  try {
    await navigator.clipboard.writeText(student.id);
    document.querySelector('#card-action-status').textContent = 'Student ID copied.';
  } catch {
    document.querySelector('#card-action-status').textContent = 'Clipboard access is unavailable in this browser.';
  }
});
document.querySelector('#print-id').addEventListener('click', () => window.print());

renderDirectory();
selectStudent(selectedStudentId);
