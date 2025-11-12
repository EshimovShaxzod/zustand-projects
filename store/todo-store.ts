import { TodoStore } from "@/types/todo";
import { create } from "zustand";


export const UseTodoStore = create<TodoStore>((set) => ({
  todos: [],
  addTodo: (title: string) => {
    if (!title.trim()) return;
    set((state) => ({
      todos: [
        ...state.todos,
        { id: Date.now().toString(), text: title, completed: false },
      ],
    }));
  },
  toggleTodo: (id: string) =>
    set((state) => ({
      todos: state.todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      ),
    })),
  deleteTodo: (id: string) =>
    set((state) => ({ todos: state.todos.filter((t) => t.id !== id) })),
}));
