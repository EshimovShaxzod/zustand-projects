import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { CounterDetail } from "@/components/counter/counter";
import { TodoDetail } from "@/components/todo/todo";

// --- Statik ma'lumotni tashqariga chiqaramiz ---
const works = [
  {
    key: "counter",
    slug: "counter-app",
    title: "Counter App",
    icon: "🔢",
    color: "from-blue-500 to-blue-600",
    component: <CounterDetail />,
  },
  {
    key: "todo",
    slug: "todo-app",
    title: "Todo App",
    icon: "✓",
    color: "from-purple-500 to-purple-600",
    component: <TodoDetail />,
  },
];

// --- NotFound Component ---
function NotFound() {
  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <h1 className="text-2xl font-bold text-foreground mb-4">Proyekt topilmadi</h1>
        <Link href="/">
          <Button>Orqaga qaytish</Button>
        </Link>
      </div>
      <Footer />
    </main>
  );
}

// --- Asosiy sahifa komponenti ---
export default async function WorksPage({ params }: { params: { slug: string } }) {
  const { slug } = await Promise.resolve(params);
  
  const work = works.find((w) => w.slug === slug);
  if (!work) return <NotFound />;

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="pt-12 px-6 max-w-4xl mx-auto w-full">
        <Link href="/" className="inline-block mb-8">
          <Button variant="outline" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Orqaga
          </Button>
        </Link>
      </section>

      {/* Detail Section */}
      <section className="py-12 px-6 max-w-4xl mx-auto w-full flex-1">
        {work.component}
      </section>

      <Footer />
    </main>
  );
}

// --- Statik yo‘llar ---
export async function generateStaticParams() {
  return works.map((work) => ({ slug: work.slug }));
}
