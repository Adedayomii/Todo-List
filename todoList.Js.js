const todoList = [];


function addTodo () {
    const inputElement = document.querySelector('.js-name-input');
    const name = inputElement.value;

    const dateElement = document.querySelector('.js-date-input');
    const date = dateElement.value;

    todoList.push({
        name: name,
        date: date
    });
    inputElement.value = '';
    dateElement.value = '';

     renderTodoList();

}

function renderTodoList () {
    let todoListHTML = '';

    for (let i =0; i < todoList.length; i++) {
        const todo = todoList[i];
        const a = todo.name;
        const b = todo.date;
        const html = `
            <div>${a}</div>
            <div>${b}</div>
            <button onclick= "
            todoList.splice(${i}, 1)
            renderTodoList();
            " class = "delete-button">Delete</button>`;
            todoListHTML += html;

    }

    document.querySelector('.js-todo-list').innerHTML = todoListHTML;
}

function enterKey (event) {
    if (event.key === "Enter") {
        addTodo(); 
    }
}

