class TodoApp {
    constructor() {
        this.todos = this.loadFromStorage();
        this.currentFilter = 'all';
        this.editingId = null;

        this.initElements();
        this.bindEvents();
        this.render();
    }

    initElements() {
        this.input = document.getElementById('todoInput');
        this.addBtn = document.getElementById('addBtn');
        this.todoList = document.getElementById('todoList');
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.taskCount = document.getElementById('taskCount');
        this.clearCompletedBtn = document.getElementById('clearCompleted');
    }

    bindEvents() {
        this.addBtn.addEventListener('click', () => this.addTodo());
        this.input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTodo();
        });

        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.currentFilter = btn.dataset.filter;
                this.updateFilterButtons();
                this.render();
            });
        });

        this.clearCompletedBtn.addEventListener('click', () => this.clearCompleted());
    }

    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    addTodo() {
        const text = this.input.value.trim();
        if (!text) return;

        const todo = {
            id: this.generateId(),
            text: text,
            completed: false,
            createdAt: new Date().toISOString()
        };

        this.todos.unshift(todo);
        this.saveToStorage();
        this.render();
        this.input.value = '';
        this.input.focus();
    }

    toggleTodo(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.saveToStorage();
            this.render();
        }
    }

    deleteTodo(id) {
        this.todos = this.todos.filter(t => t.id !== id);
        this.saveToStorage();
        this.render();
    }

    startEdit(id) {
        this.editingId = id;
        this.render();

        const input = document.querySelector(`[data-id="${id}"] .todo-text`);
        if (input) {
            input.focus();
            const length = input.value.length;
            input.setSelectionRange(length, length);
        }
    }

    saveEdit(id, newText) {
        const text = newText.trim();
        if (!text) {
            this.deleteTodo(id);
            return;
        }

        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.text = text;
            this.saveToStorage();
        }
        this.editingId = null;
        this.render();
    }

    cancelEdit() {
        this.editingId = null;
        this.render();
    }

    clearCompleted() {
        this.todos = this.todos.filter(t => !t.completed);
        this.saveToStorage();
        this.render();
    }

    getFilteredTodos() {
        switch (this.currentFilter) {
            case 'active':
                return this.todos.filter(t => !t.completed);
            case 'completed':
                return this.todos.filter(t => t.completed);
            default:
                return this.todos;
        }
    }

    updateFilterButtons() {
        this.filterBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === this.currentFilter);
        });
    }

    updateTaskCount() {
        const activeCount = this.todos.filter(t => !t.completed).length;
        const totalCount = this.todos.length;
        this.taskCount.textContent = `${activeCount}件の未完了 / ${totalCount}件のタスク`;
    }

    render() {
        const filteredTodos = this.getFilteredTodos();

        if (filteredTodos.length === 0) {
            this.todoList.innerHTML = '<li class="empty-message">タスクがありません</li>';
        } else {
            this.todoList.innerHTML = filteredTodos.map(todo => this.createTodoHTML(todo)).join('');
            this.bindTodoEvents();
        }

        this.updateTaskCount();
    }

    createTodoHTML(todo) {
        const isEditing = this.editingId === todo.id;
        const escapedText = this.escapeHtml(todo.text);

        if (isEditing) {
            return `
                <li class="todo-item ${todo.completed ? 'completed' : ''}" data-id="${todo.id}">
                    <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''}>
                    <input type="text" class="todo-text editing" value="${escapedText}">
                    <div class="todo-actions" style="opacity: 1;">
                        <button class="edit-btn save-btn">保存</button>
                        <button class="delete-btn cancel-btn">取消</button>
                    </div>
                </li>
            `;
        }

        return `
            <li class="todo-item ${todo.completed ? 'completed' : ''}" data-id="${todo.id}">
                <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''}>
                <span class="todo-text">${escapedText}</span>
                <div class="todo-actions">
                    <button class="edit-btn">編集</button>
                    <button class="delete-btn">削除</button>
                </div>
            </li>
        `;
    }

    bindTodoEvents() {
        this.todoList.querySelectorAll('.todo-item').forEach(item => {
            const id = item.dataset.id;
            const checkbox = item.querySelector('.todo-checkbox');
            const editBtn = item.querySelector('.edit-btn');
            const deleteBtn = item.querySelector('.delete-btn');
            const textEl = item.querySelector('.todo-text');

            checkbox.addEventListener('change', () => this.toggleTodo(id));

            if (this.editingId === id) {
                const saveBtn = item.querySelector('.save-btn');
                const cancelBtn = item.querySelector('.cancel-btn');

                saveBtn.addEventListener('click', () => this.saveEdit(id, textEl.value));
                cancelBtn.addEventListener('click', () => this.cancelEdit());
                textEl.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') this.saveEdit(id, textEl.value);
                });
                textEl.addEventListener('keydown', (e) => {
                    if (e.key === 'Escape') this.cancelEdit();
                });
            } else {
                editBtn.addEventListener('click', () => this.startEdit(id));
                deleteBtn.addEventListener('click', () => this.deleteTodo(id));
                textEl.addEventListener('dblclick', () => this.startEdit(id));
            }
        });
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    saveToStorage() {
        localStorage.setItem('todos', JSON.stringify(this.todos));
    }

    loadFromStorage() {
        const data = localStorage.getItem('todos');
        return data ? JSON.parse(data) : [];
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new TodoApp();
});
