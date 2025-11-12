import { ProjectCard } from "@/components/project-card";
import { projects } from "@/data";

export function ProjectsGrid() {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="space-y-16">
        <div className="space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Qilingan ishlar
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Men o&lsquo;qab turgan vaqtda yaratgan ajoyib proyektlarning
            to&lsquo;plami
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
