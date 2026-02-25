const API = '/api/tasks';
let currentFilter = 'all';
let tasks = [];

// ── Fetch & Render ────────────────────────────────────────────────────────────

async function loadTasks() {
  const res = await fetch(API);
  tasks = await res.json();
  render();
}

function render() {
  const list = document.getElementById('task-list');
  const filtered = currentFilter === 'all'
    ? tasks
    : tasks.filter(t => t.status === currentFilter);

  if (filtered.length === 0) {
    list.innerHTML = '<li class="empty">No tasks here.</li>';
    return;
  }

  list.innerHTML = filtered.map(task => `
    <li class="task-item" data-id="${task.id}">
      <div class="task-info">
        <div class="task-title">${escHtml(task.title)}</div>
        ${task.description ? `<div class="task-desc">${escHtml(task.description)}</div>` : ''}
      </div>
      <span class="badge badge-${task.status}">${task.status}</span>
      <select class="btn-status" onchange="changeStatus(${task.id}, this.value)">
        <option value="pending"     ${task.status === 'pending'     ? 'selected' : ''}>Pending</option>
        <option value="in-progress" ${task.status === 'in-progress' ? 'selected' : ''}>In Progress</option>
        <option value="done"        ${task.status === 'done'        ? 'selected' : ''}>Done</option>
      </select>
      <button class="btn-delete" onclick="deleteTask(${task.id})">Delete</button>
    </li>
  `).join('');
}

// ── Add Task ──────────────────────────────────────────────────────────────────

document.getElementById('task-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const title = document.getElementById('title').value.trim();
  const description = document.getElementById('description').value.trim();

  await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, description }),
  });

  e.target.reset();
  loadTasks();
});

// ── Update Status ─────────────────────────────────────────────────────────────

async function changeStatus(id, status) {
  await fetch(`${API}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  });
  loadTasks();
}

// ── Delete Task ───────────────────────────────────────────────────────────────

async function deleteTask(id) {
  await fetch(`${API}/${id}`, { method: 'DELETE' });
  loadTasks();
}

// ── Filter Tabs ───────────────────────────────────────────────────────────────

document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    currentFilter = tab.dataset.filter;
    render();
  });
});

// ── Helpers ───────────────────────────────────────────────────────────────────

function escHtml(str) {
  return str.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

// Init
loadTasks();
