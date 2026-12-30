const $ = selector => document.querySelector(selector);
const titles = { all: 'All follow-ups', today: 'Due today', overdue: 'Overdue',
  upcoming: 'Upcoming', done: 'Completed' };
let tasks = [];
let view = 'all';
let editing = null;
const editor = $('#editor');
const form = $('#task-form');

function localDay(offset = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0')].join('-');
}

function displayDate(day) {
  return new Date(day + 'T12:00:00').toLocaleDateString(undefined,
    { month: 'short', day: 'numeric', year: 'numeric' });
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

async function request(url, method = 'GET', data) {
  const response = await fetch(url, { method, headers: { 'Content-Type': 'application/json' },
    body: data === undefined ? undefined : JSON.stringify(data) });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || 'Request failed.');
  return result;
}

function matches(task, selected) {
  if (selected === 'all') return true;
  if (selected === 'done') return task.status === 'done';
  if (task.status !== 'open') return false;
  if (selected === 'today') return task.due === localDay();
  if (selected === 'overdue') return task.due < localDay();
  return task.due > localDay();
}

function openEditor(task = null) {
  editing = task ? task.id : null;
  form.reset();
  $('#dialog-title').textContent = task ? 'Edit follow-up' : 'New follow-up';
  for (const key of ['title', 'contact', 'notes', 'priority', 'due']) {
    form.elements[key].value = task ? task[key] : key === 'due' ? localDay() : key === 'priority' ? 'normal' : '';
  }
  $('#form-error').textContent = '';
  editor.showModal();
}

async function refresh(message = '') {
  tasks = await request('/api/tasks');
  $('#notice').textContent = message;
  render();
}

async function toggle(task) {
  try {
    await request('/api/tasks/' + task.id, 'PATCH', { status: task.status === 'done' ? 'open' : 'done' });
    await refresh(task.status === 'done' ? 'Follow-up reopened.' : 'Follow-up completed.');
  } catch (error) { $('#notice').textContent = error.message; }
}

function render() {
  $('#date-label').textContent = displayDate(localDay());
  const counts = {};
  for (const key of Object.keys(titles)) {
    counts[key] = tasks.filter(task => matches(task, key)).length;
    $('#count-' + key).textContent = counts[key];
  }
  $('#metric-open').textContent = tasks.filter(task => task.status === 'open').length;
  for (const key of ['today', 'overdue', 'done']) $('#metric-' + key).textContent = counts[key];
  document.querySelectorAll('[data-view]').forEach(button => {
    button.classList.toggle('active', button.dataset.view === view);
    button.setAttribute('aria-pressed', String(button.dataset.view === view));
  });
  $('#list-title').textContent = titles[view];
  const query = $('#search').value.trim().toLowerCase();
  const visible = tasks.filter(task => matches(task, view) &&
    [task.title, task.contact, task.notes].join(' ').toLowerCase().includes(query))
    .sort((a, b) => Number(a.status === 'done') - Number(b.status === 'done') ||
      a.due.localeCompare(b.due) || b.createdAt.localeCompare(a.createdAt));
  const list = $('#task-list');
  list.replaceChildren();
  if (!visible.length) {
    const empty = element('div', 'empty');
    empty.append(element('h3', '', query ? 'No matching follow-ups' : 'Nothing here yet'),
      element('p', '', query ? 'Try a different search.' : 'Add a follow-up to keep your next commitment in view.'));
    if (!query) {
      const add = element('button', 'secondary', 'Add follow-up');
      add.onclick = () => openEditor();
      empty.append(add);
    }
    list.append(empty);
    return;
  }
  for (const task of visible) {
    const row = element('article', 'task' + (task.status === 'done' ? ' done' : ''));
    const check = element('button', 'check', task.status === 'done' ? '✓' : '');
    check.setAttribute('aria-label', (task.status === 'done' ? 'Reopen ' : 'Complete ') + task.title);
    check.onclick = () => toggle(task);
    const body = element('div', 'task-body');
    body.append(element('h3', '', task.title));
    const meta = element('div', 'meta' + (task.status === 'open' && task.due < localDay() ? ' late' : ''),
      'Due ' + displayDate(task.due) + (task.contact ? ' · ' + task.contact : ''));
    meta.append(element('span', 'tag ' + task.priority, task.priority));
    body.append(meta);
    if (task.notes) body.append(element('p', 'task-note', task.notes));
    const edit = element('button', 'edit', 'Edit');
    edit.setAttribute('aria-label', 'Edit ' + task.title);
    edit.onclick = () => openEditor(task);
    row.append(check, body, edit);
    list.append(row);
  }
}

document.querySelectorAll('[data-view]').forEach(button => {
  button.onclick = () => { view = button.dataset.view; $('#notice').textContent = ''; render(); };
});
$('#search').oninput = render;
$('#new-task').onclick = () => openEditor();
$('#close-editor').onclick = $('#cancel-editor').onclick = () => editor.close();
form.onsubmit = async event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  try {
    await request(editing ? '/api/tasks/' + editing : '/api/tasks', editing ? 'PATCH' : 'POST', data);
    editor.close();
    view = 'all';
    $('#search').value = '';
    await refresh('Follow-up saved.');
  } catch (error) { $('#form-error').textContent = error.message; }
};
refresh().catch(error => { $('#notice').textContent = error.message; });
