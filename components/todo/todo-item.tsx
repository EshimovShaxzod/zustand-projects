import { CheckCircle, Circle, Trash2 } from "lucide-react";
import { Button } from "../ui/button";
import { TodoItemProps } from "@/types/todo";

function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <div className="flex items-center justify-between gap-3 p-3 rounded-lg bg-background border border-border hover:border-purple-500/50 transition group">
      <div className="flex items-center gap-x-2">
        <Button onClick={() => onToggle(todo.id)}>
          {todo.completed ? <CheckCircle /> : <Circle />}
        </Button>
        <span
          className={
            todo.completed
              ? "line-through text-muted-foreground"
              : "text-foreground"
          }
        >
          {todo.text}
        </span>
      </div>
      <Button onClick={() => onDelete(todo.id)}>
        {" "}
        <Trash2 />{" "}
      </Button>
    </div>
  );
}

export default TodoItem;
