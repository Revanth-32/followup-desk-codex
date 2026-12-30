const test = require('node:test');
const assert = require('node:assert/strict');
const { createTask, updateTask, listTasks, validDate, today } = require('../lib/tasks');

const base = { title: 'Review proposal', contact: 'Design team', due: '2026-03-15', priority: 'high' };

test('validates calendar dates and required fields', () => {
  assert.equal(validDate('2024-02-29'), true);
  assert.equal(validDate('2025-02-29'), false);
  assert.throws(() => createTask({ ...base, title: ' ' }));
  assert.throws(() => createTask({ ...base, due: '2026-02-30' }));
  assert.throws(() => createTask({ ...base, priority: 'urgent' }));
  assert.equal(today(new Date(2026, 0, 2)), '2026-01-02');
});

test('updates preserve identity and creation time', () => {
  const task = createTask(base);
  const updated = updateTask(task, { status: 'done', id: 'other', createdAt: 'other' });
  assert.equal(updated.id, task.id);
  assert.equal(updated.createdAt, task.createdAt);
  assert.equal(updated.status, 'done');
  assert.equal(task.status, 'open');
});

test('filters by due date, completion and search', () => {
  const tasks = [
    createTask({ ...base, title: 'Past', due: '2026-03-14' }),
    createTask({ ...base, title: 'Today' }),
    createTask({ ...base, title: 'Future', due: '2026-03-16' }),
    createTask({ ...base, title: 'Finished', status: 'done' })
  ];
  const date = '2026-03-15';
  for (const [view, title] of [['overdue', 'Past'], ['today', 'Today'], ['upcoming', 'Future'], ['done', 'Finished']]) {
    assert.deepEqual(listTasks(tasks, { view, date }).map(task => task.title), [title]);
  }
  assert.equal(listTasks(tasks, { query: 'DESIGN', date }).length, 4);
  assert.deepEqual(listTasks(tasks, { query: 'missing', date }), []);
});
