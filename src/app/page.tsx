import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center h-[80vh] text-center px-4">
      <h1 className="text-5xl font-bold mb-4">Hi, I'm Rayan 👋</h1>

      <p className="text-lg text-gray-600 max-w-xl mb-6">
        A passionate web developer building modern web applications using React
        and Next.js.
      </p>

      <Link
        href="/projects"
        className="bg-black text-white px-6 py-3 rounded-lg hover:opacity-80 transition"
      >
        View My Projects
      </Link>
    </main>
  );
}
