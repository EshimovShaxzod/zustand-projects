"use client";

import { SetStateAction, useMemo, useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { BrushCleaning, Plus } from "lucide-react";
import { UseTodoStore } from "@/store/todo-store";
import TodoItem from "./todo-item";

export function TodoDetail() {
  const { addTodo, toggleTodo, deleteTodo, todos } = UseTodoStore();

  const [input, setInput] = useState("");

  const handleAddTodo = () => {
    if (!input.trim()) return;
    addTodo(input);
    setInput("");
  };

  const { completedCount, percent } = useMemo(() => {
    const completedCount = todos.filter((t) => t.completed).length;
    const percent =
      todos.length === 0
        ? 0
        : Math.round((completedCount / todos.length) * 100);
    return { completedCount, percent };
  }, [todos]);

  return (
    <div className="space-y-12">
      {/* Interactive Demo */}
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-foreground">Demo</h3>
        <Card className="p-8 border-border bg-linear-to-br from-purple-500/5 to-purple-600/5">
          <div className="space-y-6">
            {/* Progress */}
            <div className="flex justify-between items-center">
              <div>
                <p className="text-muted-foreground text-sm">Tugallandi</p>
                <p className="text-3xl font-bold text-purple-600">
                  {completedCount} / {todos.length}
                </p>
              </div>
              <div className="w-20 h-20 rounded-full bg-purple-600/10 flex items-center justify-center">
                <span className="text-2xl font-bold text-purple-600">
                  {percent}%
                </span>
              </div>
            </div>

            {/* Input */}
            <div className="flex gap-2">
              <Input
                placeholder="Yangi ish qo'shish..."
                value={input}
                onChange={(e: { target: { value: SetStateAction<string> } }) =>
                  setInput(e.target.value)
                }
                onKeyPress={(e: { key: string }) =>
                  e.key === "Enter" && handleAddTodo()
                }
                className="flex-1"
              />
              <Button
                onClick={handleAddTodo}
                className="bg-purple-600 hover:bg-purple-700 gap-2"
              >
                <Plus className="w-4 h-4" />
                Qo&lsquo;shish
              </Button>
            </div>

            {/* Todo List */}
            <ScrollArea className="h-[300px] space-y-2">
              <div className="relative h-full flex flex-col gap-1">
                {todos.length === 0 ? (
                  <div className="flex-1 flex flex-col items-center justify-center gap-4 text-muted-foreground">
                    <BrushCleaning className="w-20 h-20" /> Ishlar mavjud emas
                  </div>
                ) : (
                  todos.map((todo) => (
                    <TodoItem
                      key={todo.id}
                      todo={todo}
                      onToggle={toggleTodo}
                      onDelete={deleteTodo}
                    />
                  ))
                )}
              </div>
            </ScrollArea>
          </div>
        </Card>
      </div>

      {/* Technologies */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold text-foreground">Texnologiyalar</h3>
        <div className="flex flex-wrap gap-2">
          {["Next.js", "TypeScript", "Zustand", "Tailwind CSS"].map((tech) => (
            <span
              key={tech}
              className="px-4 py-2 rounded-lg bg-purple-600/10 text-purple-600 text-sm font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
