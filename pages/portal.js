const rosters = {
  'SS 2 Science': [
    { id: 'STU-2026-104', name: 'Chinedu Adeyemi' },
    { id: 'STU-2026-087', name: 'Zainab Abdullahi' },
    { id: 'STU-2026-118', name: 'Emeka Nwosu' },
    { id: 'STU-2026-095', name: 'David Olatunji' },
    { id: 'STU-2026-131', name: 'Amina Yusuf' },
    { id: 'STU-2026-142', name: 'Tunde Balogun' },
  ],
  'JSS 2B': [
    { id: 'STU-2026-203', name: 'Zainab Abdullahi' },
    { id: 'STU-2026-215', name: 'Emeka Okoro' },
    { id: 'STU-2026-229', name: 'Fatima Sule' },
    { id: 'STU-2026-237', name: 'Samuel James' },
    { id: 'STU-2026-248', name: 'Grace Nwankwo' },
  ],
  'Primary 5': [
    { id: 'STU-2026-311', name: 'Tobi Adeyemi' },
    { id: 'STU-2026-325', name: 'Aisha Danjuma' },
    { id: 'STU-2026-332', name: 'Kelechi Eze' },
    { id: 'STU-2026-346', name: 'Mariam Bello' },
    { id: 'STU-2026-358', name: 'Peter Okafor' },
  ],
};

const attendanceStorageKey = 'scholarbase-teacher-attendance-v1';
const lessonStorageKey = 'scholarbase-teacher-lessons-v1';
const classSelect = document.querySelector('#register-class');
const dateInput = document.querySelector('#register-date');
const attendanceRows = document.querySelector('#attendance-rows');
const saveState = document.querySelector('#register-save-state');

function localDateValue(date = new Date()) {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function readStorage(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || '{}');
  } catch {
    return {};
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function attendanceContext() {
  return `${dateInput.value}|${classSelect.value}`;
}

function updateRegisterSummary() {
  const selects = Array.from(attendanceRows.querySelectorAll('select'));
  const statuses = selects.map((select) => select.value);
  const present = statuses.filter((status) => status === 'present').length;
  const absent = statuses.filter((status) => status === 'absent').length;
  const late = statuses.filter((status) => status === 'late').length;
  const marked = statuses.filter(Boolean).length;
  const total = statuses.length;

  document.querySelector('#marked-count').textContent = `${marked} / ${total}`;
  document.querySelector('#present-count').textContent = String(present);
  document.querySelector('#absent-count').textContent = String(absent);
  document.querySelector('#register-late-count').textContent = String(late);
  document.querySelector('#register-progress').textContent = `${marked} / ${total}`;
  document.querySelector('#attendance-rate').textContent = total && marked === total
    ? `${Math.round((present / total) * 100)}%`
    : '—';
  document.querySelector('#attendance-summary').textContent = marked
    ? `${present} present · ${absent} absent · ${late} late`
    : 'No students marked yet';
}

function makeAttendanceRow(student, savedRecord = {}) {
  const row = document.createElement('tr');
  row.className = 'border-b border-slate-100 last:border-0';

  const name = document.createElement('th');
  name.scope = 'row';
  name.className = 'p-3 font-bold text-ink';
  name.textContent = student.name;
  row.append(name);

  const studentId = document.createElement('td');
  studentId.className = 'p-3 text-slate-500';
  studentId.textContent = student.id;
  row.append(studentId);

  const statusCell = document.createElement('td');
  statusCell.className = 'p-2';
  const status = document.createElement('select');
  status.required = true;
  status.className = 'h-10 w-36 rounded-lg border border-slate-200 bg-white px-2 text-xs text-ink focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100';
  status.setAttribute('aria-label', `${student.name} attendance status`);
  status.dataset.studentId = student.id;
  status.add(new Option('Select status', ''));
  status.add(new Option('Present', 'present'));
  status.add(new Option('Absent', 'absent'));
  status.add(new Option('Late', 'late'));
  status.value = savedRecord.status || '';
  status.addEventListener('change', () => {
    saveState.textContent = 'Unsaved changes';
    saveState.className = 'text-xs font-bold text-amber-700';
    updateRegisterSummary();
  });
  statusCell.append(status);
  row.append(statusCell);

  const noteCell = document.createElement('td');
  noteCell.className = 'p-2';
  const note = document.createElement('input');
  note.type = 'text';
  note.maxLength = 100;
  note.placeholder = 'Add a note';
  note.value = savedRecord.note || '';
  note.className = 'h-10 w-full min-w-48 rounded-lg border border-slate-200 px-3 text-xs text-ink placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100';
  note.setAttribute('aria-label', `${student.name} attendance note`);
  note.addEventListener('input', () => {
    saveState.textContent = 'Unsaved changes';
    saveState.className = 'text-xs font-bold text-amber-700';
  });
  noteCell.append(note);
  row.append(noteCell);
  return row;
}

function renderAttendance() {
  const savedRegister = readStorage(attendanceStorageKey)[attendanceContext()];
  attendanceRows.replaceChildren();
  for (const student of rosters[classSelect.value] || []) {
    attendanceRows.append(makeAttendanceRow(student, savedRegister?.students?.[student.id]));
  }

  if (savedRegister?.savedAt) {
    saveState.textContent = `Saved at ${new Date(savedRegister.savedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    saveState.className = 'text-xs font-bold text-emerald-700';
  } else {
    saveState.textContent = 'No register saved yet';
    saveState.className = 'text-xs font-bold text-slate-500';
  }
  updateRegisterSummary();
}

function updateLessonTicks() {
  const lessonRecords = readStorage(lessonStorageKey);
  const todaysLessons = lessonRecords[localDateValue()] || {};
  const checkboxes = Array.from(document.querySelectorAll('.lesson-done'));

  for (const checkbox of checkboxes) {
    checkbox.checked = Boolean(todaysLessons[checkbox.dataset.lessonId]);
  }
  document.querySelector('#lessons-completed').textContent = `${checkboxes.filter((checkbox) => checkbox.checked).length} / ${checkboxes.length}`;
}

function saveLessons() {
  const lessonRecords = readStorage(lessonStorageKey);
  const todayKey = localDateValue();
  lessonRecords[todayKey] ||= {};
  for (const checkbox of document.querySelectorAll('.lesson-done')) {
    lessonRecords[todayKey][checkbox.dataset.lessonId] = checkbox.checked;
  }
  if (!writeStorage(lessonStorageKey, lessonRecords)) return;
  updateLessonTicks();
}

function saveAttendance() {
  const statusInputs = Array.from(attendanceRows.querySelectorAll('select'));
  const incomplete = statusInputs.find((select) => !select.value);
  if (incomplete) {
    incomplete.focus();
    saveState.textContent = 'Mark every student before saving';
    saveState.className = 'text-xs font-bold text-rose-700';
    return;
  }

  const students = {};
  for (const row of attendanceRows.querySelectorAll('tr')) {
    const status = row.querySelector('select');
    const note = row.querySelector('input[type="text"]');
    students[status.dataset.studentId] = { status: status.value, note: note.value.trim() };
  }

  const attendanceRecords = readStorage(attendanceStorageKey);
  attendanceRecords[attendanceContext()] = { students, savedAt: new Date().toISOString() };
  if (!writeStorage(attendanceStorageKey, attendanceRecords)) {
    saveState.textContent = 'Could not save in this browser. Check storage settings.';
    saveState.className = 'text-xs font-bold text-rose-700';
    return;
  }

  saveState.textContent = `Saved at ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
  saveState.className = 'text-xs font-bold text-emerald-700';
  updateRegisterSummary();
}

function markAllPresent() {
  for (const status of attendanceRows.querySelectorAll('select')) {
    status.value = 'present';
  }
  saveState.textContent = 'Unsaved changes';
  saveState.className = 'text-xs font-bold text-amber-700';
  updateRegisterSummary();
}

const today = new Date();
dateInput.value = localDateValue(today);
document.querySelector('#timetable-date').textContent = today.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
classSelect.addEventListener('change', renderAttendance);
dateInput.addEventListener('change', renderAttendance);
document.querySelector('#mark-all-present').addEventListener('click', markAllPresent);
document.querySelector('#save-register').addEventListener('click', saveAttendance);
for (const checkbox of document.querySelectorAll('.lesson-done')) checkbox.addEventListener('change', saveLessons);
renderAttendance();
updateLessonTicks();
