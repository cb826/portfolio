var tasks = [];
var currentFilter = 'all';

function saveTasks() {
  localStorage.setItem('planner_tasks', JSON.stringify(tasks));
}

function addTask(text, priority) {
  tasks.push({ id: Date.now(), text: text, priority: priority, done: false });
  saveTasks();
  showTasks();
}

function toggleTask(id) {
  for (var i = 0; i < tasks.length; i++) {
    if (tasks[i].id === id) {
      tasks[i].done = !tasks[i].done;
    }
  }
  saveTasks();
  showTasks();
}

function deleteTask(id) {
  var newList = [];
  for (var i = 0; i < tasks.length; i++) {
    if (tasks[i].id !== id) {
      newList.push(tasks[i]);
    }
  }
  tasks = newList;
  saveTasks();
  showTasks();
}

function showTasks() {
  var list = document.getElementById('task-list');
  var emptyMsg = document.getElementById('empty-state');
  list.innerHTML = '';

  var visible = [];
  for (var i = 0; i < tasks.length; i++) {
    if (currentFilter === 'active' && tasks[i].done) continue;
    if (currentFilter === 'completed' && !tasks[i].done) continue;
    visible.push(tasks[i]);
  }

  if (visible.length === 0) {
    emptyMsg.style.display = 'flex';
  } else {
    emptyMsg.style.display = 'none';

    for (var j = 0; j < visible.length; j++) {
      var task = visible[j];

      var item = document.createElement('div');
      item.className = 'task-item' + (task.done ? ' done' : '');

      var checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'task-check';
      checkbox.checked = task.done;
      checkbox.setAttribute('aria-label', 'Mark complete');
      checkbox.addEventListener('change', function (t) {
        return function () { toggleTask(t.id); };
      }(task));

      var textSpan = document.createElement('span');
      textSpan.className = 'task-text';
      textSpan.textContent = task.text;

      var prioSpan = document.createElement('span');
      prioSpan.className = 'task-priority priority-' + task.priority.toLowerCase();
      prioSpan.textContent = task.priority;

      var deleteBtn = document.createElement('button');
      deleteBtn.className = 'task-delete';
      deleteBtn.textContent = '×';
      deleteBtn.setAttribute('aria-label', 'Delete task');
      deleteBtn.addEventListener('click', function (t) {
        return function () { deleteTask(t.id); };
      }(task));

      item.appendChild(checkbox);
      item.appendChild(textSpan);
      item.appendChild(prioSpan);
      item.appendChild(deleteBtn);
      list.appendChild(item);
    }
  }

  updateProgress();
}

function updateProgress() {
  var total = tasks.length;
  var done = 0;
  for (var i = 0; i < tasks.length; i++) {
    if (tasks[i].done) done++;
  }
  var pct = total > 0 ? Math.round((done / total) * 100) : 0;

  document.getElementById('progress-fill').style.width = pct + '%';
  document.getElementById('progress-fraction').textContent = done + ' of ' + total + ' completed';
  document.getElementById('progress-label').textContent = pct + '% done';
}

document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('add-task-form');
  var taskInput = document.getElementById('task-input');
  var prioSelect = document.getElementById('task-priority');
  var filterBtns = document.querySelectorAll('.filter-btn');

  var stored = localStorage.getItem('planner_tasks');
  if (stored) {
    tasks = JSON.parse(stored);
  } else {
    tasks = [
      { id: 1, text: 'Submit CSC 106 Web Technologies assignment', priority: 'High', done: false },
      { id: 2, text: 'Read Chapter 4 — Network Protocols (COS 101)', priority: 'Medium', done: false },
      { id: 3, text: 'Complete STA 111 descriptive statistics exercises', priority: 'Low', done: true }
    ];
    saveTasks();
  }

  showTasks();

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var text = taskInput.value.trim();
    if (!text) {
      taskInput.classList.add('invalid');
      taskInput.focus();
      return;
    }
    taskInput.classList.remove('invalid');
    addTask(text, prioSelect.value);
    taskInput.value = '';
    prioSelect.value = 'Medium';
    taskInput.focus();
  });

  taskInput.addEventListener('input', function () {
    taskInput.classList.remove('invalid');
  });

  for (var i = 0; i < filterBtns.length; i++) {
    filterBtns[i].addEventListener('click', function () {
      currentFilter = this.getAttribute('data-filter');
      for (var j = 0; j < filterBtns.length; j++) {
        filterBtns[j].classList.remove('active');
      }
      this.classList.add('active');
      showTasks();
    });
  }
});
