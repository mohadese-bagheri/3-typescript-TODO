
type Todo = {
    id: number,
    title: string,
    completed: boolean
}

let todos: Todo[] = [];

const form = document.querySelector("#todo_form") as HTMLFormElement;
const input = document.querySelector("#todo_input") as HTMLInputElement;
const list = document.querySelector("#todo_list") as HTMLDListElement;
const count = document.querySelector("#todo_count") as HTMLSpanElement;
const empty = document.querySelector("#empty") as HTMLParagraphElement;



function addtodo(title: string): Todo {
    const todo: Todo = {
        id: Date.now(),
        title: title,
        completed: false
    }

    todos.push(todo);
    return todo;
}