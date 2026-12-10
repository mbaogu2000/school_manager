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

const draftStorageKey = 'scholarbase-score-drafts-v1';
const classSelect = document.querySelector('#class-select');
const termSelect = document.querySelector('#term-select');
const subjectSelect = document.querySelector('#subject-select');
const assessmentSelect = document.querySelector('#assessment-select');
const caMaximum = document.querySelector('#ca-maximum');
const examMaximum = document.querySelector('#exam-maximum');
const scoreRows = document.querySelector('#score-rows');
const maximumError = document.querySelector('#maximum-error');
const saveStatus = document.querySelector('#save-status');

function readDrafts() {
  try {
    return JSON.parse(localStorage.getItem(draftStorageKey) || '{}');
  } catch {
    return {};
  }
}

function contextKey() {
  return [classSelect.value, termSelect.value, subjectSelect.value, assessmentSelect.value].join('|');
}

function gradeFor(percentage) {
  if (percentage >= 75) return 'A1';
  if (percentage >= 70) return 'B2';
  if (percentage >= 65) return 'B3';
  if (percentage >= 60) return 'C4';
  if (percentage >= 55) return 'C5';
  if (percentage >= 50) return 'C6';
  if (percentage >= 45) return 'D7';
  if (percentage >= 40) return 'E8';
  return 'F9';
}

function createScoreInput(student, component, maximum, savedValue) {
  const input = document.createElement('input');
  input.type = 'number';
  input.min = '0';
  input.max = String(maximum);
  input.step = '1';
  input.required = true;
  input.inputMode = 'numeric';
  input.dataset.component = component;
  input.className = 'h-10 w-20 rounded-lg border border-slate-200 px-2 text-right text-xs text-ink focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100';
  input.setAttribute('aria-label', `${student.name} ${component === 'ca' ? 'continuous assessment' : 'exam'} score`);
  if (savedValue !== undefined && savedValue !== null) input.value = String(savedValue);
  input.addEventListener('input', refreshSummary);
  return input;
}

function appendCell(row, content, className = 'px-3 py-3') {
  const cell = document.createElement('td');
  cell.className = className;
  if (content instanceof HTMLElement) cell.append(content);
  else cell.textContent = content;
  row.append(cell);
  return cell;
}

function renderRoster() {
  const savedDraft = readDrafts()[contextKey()] || {};
  caMaximum.value = String(savedDraft.caMaximum ?? 40);
  examMaximum.value = String(savedDraft.examMaximum ?? 60);
  const savedRecords = savedDraft.scores || savedDraft;
  const students = rosters[classSelect.value] || [];
  scoreRows.replaceChildren();

  for (const student of students) {
    const record = savedRecords[student.id] || {};
    const row = document.createElement('tr');
    row.dataset.studentId = student.id;
    row.className = 'border-b border-slate-100 last:border-0';

    const nameCell = document.createElement('th');
    nameCell.scope = 'row';
    nameCell.className = 'px-3 py-3';
    const name = document.createElement('span');
    name.className = 'block font-bold text-ink';
    name.textContent = student.name;
    const studentId = document.createElement('span');
    studentId.className = 'mt-1 block text-[10px] font-normal text-slate-500';
    studentId.textContent = student.id;
    nameCell.append(name, studentId);
    row.append(nameCell);

    const caCell = document.createElement('td');
    caCell.className = 'px-3 py-2';
    caCell.append(createScoreInput(student, 'ca', caMaximum.value, record.ca));
    row.append(caCell);

    const examCell = document.createElement('td');
    examCell.className = 'px-3 py-2';
    examCell.append(createScoreInput(student, 'exam', examMaximum.value, record.exam));
    row.append(examCell);

    appendCell(row, '—', 'px-3 py-3 font-bold text-ink');
    appendCell(row, '—', 'px-3 py-3 font-extrabold text-slate-400');
    appendCell(row, 'Enter both scores', 'px-3 py-3 text-slate-500');
    scoreRows.append(row);
  }

  document.querySelector('#roster-count').textContent = String(students.length);
  document.querySelector('#class-summary').textContent = classSelect.value;
  refreshSummary();
}

function updateMaximums() {
  const ca = caMaximum.valueAsNumber;
  const exam = examMaximum.valueAsNumber;
  caMaximum.setCustomValidity('');
  examMaximum.setCustomValidity('');
  const valuesValid = caMaximum.value !== '' && examMaximum.value !== '' && caMaximum.checkValidity() && examMaximum.checkValidity();
  const total = valuesValid ? ca + exam : NaN;
  const totalValid = valuesValid && total <= 100;

  maximumError.classList.toggle('hidden', valuesValid && totalValid);
  if (!valuesValid) {
    maximumError.textContent = 'Enter whole-number maximums between 1 and 100.';
  } else if (!totalValid) {
    maximumError.textContent = 'CA and exam maximums must add up to 100 marks or less.';
    examMaximum.setCustomValidity('The component maximums cannot exceed 100 marks in total.');
  }

  document.querySelector('#ca-maximum-label').textContent = `/ ${Number.isFinite(ca) ? ca : '—'}`;
  document.querySelector('#exam-maximum-label').textContent = `/ ${Number.isFinite(exam) ? exam : '—'}`;
  document.querySelector('#total-maximum-label').textContent = `/ ${Number.isFinite(total) ? total : '—'}`;
  document.querySelector('#maximum-hint').textContent = totalValid ? `Total available: ${total} marks` : 'Check component maximums';

  for (const input of scoreRows.querySelectorAll('input[data-component="ca"]')) input.max = String(Number.isFinite(ca) ? ca : 0);
  for (const input of scoreRows.querySelectorAll('input[data-component="exam"]')) input.max = String(Number.isFinite(exam) ? exam : 0);
  return totalValid;
}

function updateRow(row, totalMaximum) {
  const inputs = Array.from(row.querySelectorAll('input'));
  const totalCell = row.children[3];
  const gradeCell = row.children[4];
  const statusCell = row.children[5];
  const hasBothScores = inputs.every((input) => input.value !== '');
  const valid = hasBothScores && inputs.every((input) => input.checkValidity());

  if (!hasBothScores) {
    totalCell.textContent = '—';
    gradeCell.textContent = '—';
    gradeCell.className = 'px-3 py-3 font-extrabold text-slate-400';
    statusCell.textContent = 'Enter both scores';
    statusCell.className = 'px-3 py-3 text-slate-500';
    return null;
  }

  if (!valid || !Number.isFinite(totalMaximum) || totalMaximum <= 0) {
    totalCell.textContent = '—';
    gradeCell.textContent = '—';
    gradeCell.className = 'px-3 py-3 font-extrabold text-slate-400';
    statusCell.textContent = 'Check score';
    statusCell.className = 'px-3 py-3 font-bold text-rose-700';
    return null;
  }

  const total = inputs.reduce((sum, input) => sum + input.valueAsNumber, 0);
  const percentage = (total / totalMaximum) * 100;
  const grade = gradeFor(percentage);
  totalCell.textContent = `${total} / ${totalMaximum}`;
  gradeCell.textContent = grade;
  gradeCell.className = 'px-3 py-3 font-extrabold text-ink';
  statusCell.textContent = 'Ready';
  statusCell.className = 'px-3 py-3 font-bold text-emerald-700';
  return { total, percentage, grade };
}

function refreshSummary() {
  const maximumValid = updateMaximums();
  const totalMaximum = maximumValid ? caMaximum.valueAsNumber + examMaximum.valueAsNumber : NaN;
  const results = Array.from(scoreRows.querySelectorAll('tr')).map((row) => updateRow(row, totalMaximum));
  const completed = results.filter(Boolean);
  const average = completed.length
    ? completed.reduce((sum, result) => sum + result.percentage, 0) / completed.length
    : null;

  document.querySelector('#completed-count').textContent = `${completed.length} / ${results.length}`;
  document.querySelector('#completion-rate').textContent = `${results.length ? Math.round((completed.length / results.length) * 100) : 0}% complete`;
  document.querySelector('#class-average').textContent = average === null ? '—' : `${average.toFixed(1)}%`;
  document.querySelector('#assessment-summary').textContent = assessmentSelect.value;
  document.querySelector('#term-summary').textContent = `${termSelect.value} · 2026/2027 academic year`;
  document.querySelector('#class-summary').textContent = `${classSelect.value} · ${subjectSelect.value}`;
}

function saveDraft() {
  refreshSummary();
  if (!updateMaximums()) {
    caMaximum.reportValidity();
    examMaximum.reportValidity();
    saveStatus.textContent = 'Check the component maximums before saving.';
    saveStatus.className = 'mt-3 min-h-5 text-xs font-bold text-rose-700';
    return;
  }

  const enteredInputs = Array.from(scoreRows.querySelectorAll('input')).filter((input) => input.value !== '');
  const invalidInput = enteredInputs.find((input) => !input.checkValidity());
  if (invalidInput) {
    invalidInput.reportValidity();
    saveStatus.textContent = 'Correct the highlighted score before saving.';
    saveStatus.className = 'mt-3 min-h-5 text-xs font-bold text-rose-700';
    return;
  }
  if (!enteredInputs.length) {
    saveStatus.textContent = 'Enter at least one score before saving a draft.';
    saveStatus.className = 'mt-3 min-h-5 text-xs font-bold text-rose-700';
    return;
  }

  const records = {};
  for (const row of scoreRows.querySelectorAll('tr')) {
    const inputs = row.querySelectorAll('input');
    records[row.dataset.studentId] = {
      ca: inputs[0].value === '' ? '' : inputs[0].valueAsNumber,
      exam: inputs[1].value === '' ? '' : inputs[1].valueAsNumber,
    };
  }

  try {
    const drafts = readDrafts();
    drafts[contextKey()] = {
      caMaximum: caMaximum.valueAsNumber,
      examMaximum: examMaximum.valueAsNumber,
      scores: records,
    };
    localStorage.setItem(draftStorageKey, JSON.stringify(drafts));
    saveStatus.textContent = `Draft saved in this browser at ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}.`;
    saveStatus.className = 'mt-3 min-h-5 text-xs font-bold text-emerald-700';
  } catch {
    saveStatus.textContent = 'Browser storage is unavailable. Export a CSV to keep a copy of these scores.';
    saveStatus.className = 'mt-3 min-h-5 text-xs font-bold text-amber-700';
  }
}

function exportCsv() {
  const maximumValid = updateMaximums();
  const totalMaximum = maximumValid ? caMaximum.valueAsNumber + examMaximum.valueAsNumber : '';
  const rows = [['Student ID', 'Student', 'Class', 'Term', 'Subject', 'Assessment', 'CA', 'CA maximum', 'Exam', 'Exam maximum', 'Total', 'Grade']];

  for (const row of scoreRows.querySelectorAll('tr')) {
    const inputs = row.querySelectorAll('input');
    const result = updateRow(row, totalMaximum);
    rows.push([
      row.dataset.studentId,
      row.querySelector('th span').textContent,
      classSelect.value,
      termSelect.value,
      subjectSelect.value,
      assessmentSelect.value,
      inputs[0].value,
      caMaximum.value,
      inputs[1].value,
      examMaximum.value,
      result ? result.total : '',
      result ? result.grade : '',
    ]);
  }

  const csv = rows.map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `${classSelect.value.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-results.csv`;
  link.hidden = true;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

for (const select of [classSelect, termSelect, subjectSelect, assessmentSelect]) {
  select.addEventListener('change', renderRoster);
}
caMaximum.addEventListener('input', refreshSummary);
examMaximum.addEventListener('input', refreshSummary);
document.querySelector('#save-draft').addEventListener('click', saveDraft);
document.querySelector('#export-csv').addEventListener('click', exportCsv);
renderRoster();
