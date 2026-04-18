const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');
const emptyMsg = document.getElementById('empty-msg');

function updateEmptyMsg() {
  emptyMsg.style.display = list.children.length === 0 ? 'block' : 'none';
}

function createTaskItem(text) {
  const li = document.createElement('li');
  li.className = 'task-item';

  const left = document.createElement('div');
  left.className = 'task-left';

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.addEventListener('change', () => {
    li.classList.toggle('done', checkbox.checked);
  });

  const span = document.createElement('span');
  span.className = 'task-text';
  span.textContent = text;

  left.appendChild(checkbox);
  left.appendChild(span);

  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'delete-btn';
  deleteBtn.textContent = '✕';
  deleteBtn.setAttribute('aria-label', 'Eliminar tarea');
  deleteBtn.addEventListener('click', () => {
    li.remove();
    updateEmptyMsg();
  });

  li.appendChild(left);
  li.appendChild(deleteBtn);
  return li;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  list.appendChild(createTaskItem(text));
  input.value = '';
  input.focus();
  updateEmptyMsg();
});

updateEmptyMsg();
