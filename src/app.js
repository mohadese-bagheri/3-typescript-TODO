"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let todos = [];
const form = document.querySelector("#todo_form");
const input = document.querySelector("#todo_input");
const list = document.querySelector("#todo_list");
const count = document.querySelector("#todo_count");
const empty = document.querySelector("#empty");
function addtodo(title) {
    const todo = {
        id: Date.now(),
        title: title,
        completed: false
    };
    todos.push(todo);
    return todo;
}
function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    render();
}
function render() {
    // پاک کردن لیست قبل از رندر مجدد
    list.innerHTML = "";
    // نمایش یا مخفی کردن پیام خالی بودن
    if (todos.length === 0) {
        empty.classList.remove("hidden");
    }
    else {
        empty.classList.add("hidden");
    }
    // بروزرسانی شمارنده
    count.textContent = todos.length.toString();
    // ساخت آیتم‌ها
    todos.forEach(todo => {
        const li = document.createElement("li");
        li.className = "flex justify-between items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3";
        // متن کار
        const span = document.createElement("span");
        span.textContent = todo.title;
        span.className = "flex-1";
        // دکمه حذف
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "حذف";
        deleteBtn.className = "rounded-xl bg-red-500 px-3 py-1.5 text-sm text-white hover:bg-red-600";
        deleteBtn.addEventListener("click", () => deleteTodo(todo.id));
        li.appendChild(span);
        li.appendChild(deleteBtn);
        list.appendChild(li);
    });
}
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = input.value.trim();
    if (title === "")
        return;
    addtodo(title);
    input.value = "";
    input.focus();
    render();
});
// ✅ رندر اولیه
render();
//# sourceMappingURL=app.js.map