import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ProjectCardProps } from "@/types";

export function ProjectCard({
  title,
  slug,
  description,
  tags,
  icon,
}: ProjectCardProps) {
  return (
    <Card className="group relative overflow-hidden h-full transition-all hover:shadow-lg hover:shadow-accent/20 border-border">
      <div className="relative px-6 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="text-3xl">{icon}</div>
            <h3 className="text-xl font-semibold text-foreground transition">
              <Link href={`/works/${slug}`}>{title}</Link>{" "}
            </h3>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="mt-1 opacity-0 group-hover:opacity-100 transition"
          >
            <ArrowUpRight className="w-4 h-4" />
          </Button>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-md bg-accent/10 text-accent text-xs font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Card>
  );
}
