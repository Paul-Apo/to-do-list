document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');

    // Load tasks from localStorage if available
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    // Function to save tasks to localStorage
    const saveTasks = () => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    };

    // Function to render tasks
    const renderTasks = () => {
        taskList.innerHTML = '';
        tasks.forEach((task, index) => {
            const li = document.createElement('li');
            li.className = 'task-item';
            li.innerHTML = `
                <span class="task-text" data-index="${index}">${task.text}</span>
                <div class="task-buttons">
                    <button class="edit-btn" data-index="${index}">Edit</button>
                    <button class="delete-btn" data-index="${index}">Delete</button>
                </div>
            `;
            taskList.appendChild(li);
        });
    };

    // Add new task
    const addTask = () => {
        const text = taskInput.value.trim();
        if (text) {
            tasks.push({ text, completed: false });
            saveTasks();
            renderTasks();
            taskInput.value = '';
        }
    };

    // Edit task
    const editTask = (index) => {
        const taskText = tasks[index].text;
        const newText = prompt('Edit your task:', taskText);
        if (newText !== null && newText.trim() !== '') {
            tasks[index].text = newText.trim();
            saveTasks();
            renderTasks();
        }
    };

    // Delete task
    const deleteTask = (index) => {
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
    };

    // Event Listeners
    // Add task on button click (works for both desktop and mobile)
    addTaskBtn.addEventListener('click', (e) => {
        e.preventDefault();
        addTask();
    });

    // Add task on touch for mobile devices
    addTaskBtn.addEventListener('touchend', (e) => {
        e.preventDefault();
        addTask();
    });
    
    // Add task on Enter key press
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addTask();
        }
    });

    // Handle edit and delete on click (desktop and mobile)
    taskList.addEventListener('click', (e) => {
        const index = e.target.getAttribute('data-index');
        
        if (e.target.classList.contains('edit-btn')) {
            e.preventDefault();
            editTask(index);
        } else if (e.target.classList.contains('delete-btn')) {
            e.preventDefault();
            deleteTask(index);
        }
    });

    // Handle edit and delete on touch for mobile devices
    taskList.addEventListener('touchend', (e) => {
        const index = e.target.getAttribute('data-index');
        
        if (e.target.classList.contains('edit-btn')) {
            e.preventDefault();
            editTask(index);
        } else if (e.target.classList.contains('delete-btn')) {
            e.preventDefault();
            deleteTask(index);
        }
    });

    // Initial render
    renderTasks();
});
