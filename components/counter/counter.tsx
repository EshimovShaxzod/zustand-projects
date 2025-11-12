"use client";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, Minus, RotateCcw } from "lucide-react";
import { UseCounterStore } from "@/store/counter-store";

export function CounterDetail() {
  const { count, decrement, increment, reset } = UseCounterStore();

  return (
    <div className="space-y-12">
      {/* Interactive Demo */}
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-foreground">Demo</h3>
        <Card className="p-12 border-border bg-linear-to-br from-blue-500/5 to-blue-600/5">
          <div className="flex flex-col items-center justify-center space-y-8">
            <div className="text-center">
              <p className="text-muted-foreground text-sm mb-4">Hozirgi Soni</p>
              <div className="text-7xl font-bold text-blue-600 font-mono">
                {count}
              </div>
            </div>

            <div className="flex gap-4 flex-wrap justify-center">
              <Button
                onClick={increment}
                className="gap-2 bg-blue-600 hover:bg-blue-700"
              >
                <Plus className="w-4 h-4" />
                Qo&lsquo;shish
              </Button>
              <Button onClick={decrement} variant="outline" className="gap-2">
                <Minus className="w-4 h-4" />
                Ayirish
              </Button>
              <Button onClick={reset} variant="ghost" className="gap-2">
                <RotateCcw className="w-4 h-4" />
                Reset
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Technologies */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold text-foreground">Texnologiyalar</h3>
        <div className="flex flex-wrap gap-2">
          {["Nextjs", "TypeScript", "Zustand", "Tailwind CSS"].map((tech) => (
            <span
              key={tech}
              className="px-4 py-2 rounded-lg bg-blue-600/10 text-blue-600 text-sm font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
