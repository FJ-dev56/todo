import TodoApp from "@/components/TodoApp";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-100 via-slate-100 to-blue-100 flex items-start justify-center pt-12 px-4 pb-16">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-indigo-900 tracking-tight">TODO</h1>
          <p className="text-slate-500 mt-1 text-sm">タスクを整理しよう</p>
        </div>
        <TodoApp />
      </div>
    </main>
  );
}
