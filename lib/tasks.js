const { randomUUID } = require('node:crypto');

function today(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function validDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(value + 'T12:00:00Z');
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function validate(input) {
  if (!input || typeof input !== 'object') throw new Error('Task details are required.');
  const title = String(input.title || '').trim();
  const contact = String(input.contact || '').trim();
  const notes = String(input.notes || '').trim();
  if (!title || title.length > 120) throw new Error('Title must contain 1–120 characters.');
  if (contact.length > 100 || notes.length > 2000) throw new Error('Contact or notes are too long.');
  if (!validDate(input.due)) throw new Error('Choose a valid due date.');
  const priority = input.priority || 'normal';
  const status = input.status || 'open';
  if (!['low', 'normal', 'high'].includes(priority)) throw new Error('Invalid priority.');
  if (!['open', 'done'].includes(status)) throw new Error('Invalid status.');
  return { title, contact, notes, due: input.due, priority, status };
}

function createTask(input, now = new Date()) {
  return { ...validate(input), id: randomUUID(), createdAt: now.toISOString(), updatedAt: now.toISOString() };
}

function updateTask(task, input, now = new Date()) {
  return { ...task, ...validate({ ...task, ...input }), id: task.id, createdAt: task.createdAt,
    updatedAt: now.toISOString() };
}

function listTasks(tasks, { view = 'all', query = '', date = today() } = {}) {
  const needle = query.trim().toLowerCase();
  return tasks.filter(task => {
    const matches = [task.title, task.contact, task.notes].some(value => value.toLowerCase().includes(needle));
    if (!matches) return false;
    if (view === 'done') return task.status === 'done';
    if (view === 'overdue') return task.status === 'open' && task.due < date;
    if (view === 'today') return task.status === 'open' && task.due === date;
    if (view === 'upcoming') return task.status === 'open' && task.due > date;
    if (view === 'open') return task.status === 'open';
    return true;
  }).sort((a, b) => Number(a.status === 'done') - Number(b.status === 'done') ||
    a.due.localeCompare(b.due) || b.createdAt.localeCompare(a.createdAt));
}

module.exports = { today, validDate, createTask, updateTask, listTasks };
