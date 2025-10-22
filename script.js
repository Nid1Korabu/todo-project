const addBtn = document.getElementById('addBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

addBtn.addEventListener('click', addTask);
taskList.addEventListener('click', handleTaskClick);

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === '') {
    alert('Please enter a task!');
    return;
  }

  const li = document.createElement('li');
  li.innerHTML = `
    <span class="task-text">${taskText}</span>
    <button class="delete">Delete</button>
  `;
  
  taskList.appendChild(li);
  taskInput.value = '';
}

function handleTaskClick(e) {
  if (e.target.classList.contains('delete')) {
    e.target.parentElement.remove();
  } else if (e.target.classList.contains('task-text')) {
    e.target.parentElement.classList.toggle('completed');
  }
}
