// To-Do List Application

// Get references to the DOM elements
const taskInput = document.getElementById('task-input');
const addTaskButton = document.getElementById('add-task');
const taskList = document.getElementById('task-list');
const filterSelect = document.getElementById('filter');

// Load tasks from local storage
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Function to save tasks to local storage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Function to render tasks
function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        const taskItem = document.createElement('li');
        taskItem.textContent = task.text;
        taskItem.className = task.completed ? 'completed' : '';
        taskItem.addEventListener('click', () => toggleTaskCompletion(index));
        taskList.appendChild(taskItem);
    });
}

// Function to add new task
addTaskButton.addEventListener('click', () => {
    const taskText = taskInput.value;
    if (taskText) {
        tasks.push({ text: taskText, completed: false });
        saveTasks();
        renderTasks();
        taskInput.value = '';
    }
});

// Function to toggle task completion
function toggleTaskCompletion(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

// Function to filter tasks
filterSelect.addEventListener('change', () => {
    const filterValue = filterSelect.value;
    renderTasks();
    if (filterValue !== 'all') {
        const filteredTasks = tasks.filter(task => (filterValue === 'completed') ? task.completed : !task.completed);
        taskList.innerHTML = '';
        filteredTasks.forEach((task, index) => {
            const taskItem = document.createElement('li');
            taskItem.textContent = task.text;
            taskItem.className = task.completed ? 'completed' : '';
            taskItem.addEventListener('click', () => toggleTaskCompletion(index));
            taskList.appendChild(taskItem);
        });
    }
});

// Initial render
renderTasks();