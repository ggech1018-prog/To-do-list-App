// Connect HTML elements
const taskInput = document.getElementById('taskInput');
const priorityInput = document.getElementById('priorityInput');
const dateInput = document.getElementById('dateInput');
const taskList = document.getElementById('taskList');

// Load tasks when the page loads
document.addEventListener('DOMContentLoaded', renderTasks);

// Main function to add a new task
function addTask() {
    const taskText = taskInput.value.trim();
    const priority = priorityInput.value;
    const date = dateInput.value;

    if (taskText === "") {
        alert("Please enter a task name!");
        return;
    }

    const taskObj = { 
        id: Date.now(), // ለእያንዳንዱ ታስክ ልዩ መታወቂያ እንስጥ
        text: taskText, 
        priority: priority, 
        date: date 
    };
    
    saveTaskToLocalStorage(taskObj);
    renderTasks(); // ሁሉንም ዳታ እንደገና እንጫን

    // Clear input fields
    taskInput.value = "";
    dateInput.value = "";
}

// Save task to LocalStorage
function saveTaskToLocalStorage(taskObj) {
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.push(taskObj);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Display tasks
function renderTasks() {
    taskList.innerHTML = "";
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    if (tasks.length === 0) {
        taskList.innerHTML = "<p style='text-align:center; color:#888;'>Your list is empty. Add a new task now! 🎉</p>";
        return;
    }

    tasks.forEach(taskObj => {
        const li = document.createElement('li');
        li.classList.add(taskObj.priority);
        li.innerHTML = `
            <span>${taskObj.text} <small>(${taskObj.date})</small></span>
            <button onclick="removeTask(${taskObj.id})">Delete</button>
        `;
        taskList.appendChild(li);
    });
}

// Remove task by ID
function removeTask(id) {
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks = tasks.filter(t => t.id !== id); // ID በመጠቀም መለየት
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
}

// Add task on 'Enter' key press
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});