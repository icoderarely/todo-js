// Theme
function applyTheme(param) {
    document.body.classList.remove('dark');
    if (param === 'dark') document.body.classList.add('dark');
}

function setInitialTheme() {
    const savedTheme = localStorage.getItem('theme');
    applyTheme(savedTheme || 'dark');
}

setInitialTheme();

function toggleHandler() {
    // document.body.classList.toggle('dark');
    const currTheme = document.body.classList.contains('dark')
        ? 'dark'
        : 'light';
    const newTheme = currTheme === 'dark' ? 'light' : 'dark';
    applyTheme(newTheme);
    localStorage.setItem('theme', newTheme);
}

document
    .querySelector('#theme-toggle')
    .addEventListener('click', toggleHandler);

// Add task
let addBtn = document.querySelector('#addBtn');
let inputBox = document.querySelector('#todo-text');
let inputErr = document.querySelector('.error');
let todoList = document.querySelector('#todo-list');

function addTask() {
    let input = inputBox.value.trim();
    inputErr.classList.add('hide');
    if (!input) inputErr.classList.toggle('hide');
    else {
        let li = document.createElement('li');
        let span = document.createElement('span');
        span.textContent = input;

        let deleteBtn = document.createElement('button');
        deleteBtn.classList.add('delete-btn');
        deleteBtn.textContent = '✖';

        li.append(span, deleteBtn);
        todoList.prepend(li);
        inputBox.value = '';
    }
}

addBtn.addEventListener('click', addTask);
inputBox.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addTask();
});

// Delete task
todoList.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete-btn'))
        e.target.parentElement.remove();
});

// Completed Task
todoList.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete-btn')) return;

    const li = e.target.closest('li');
    if (li) {
        li.classList.toggle('done');
    }
    console.log(e.target.closest('li') + ' ' + e.target.closest('span'));
});
