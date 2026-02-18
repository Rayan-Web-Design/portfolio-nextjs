export default function About() {
  return (
    <main className="max-w-4xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-6">About Me</h1>

      <p className="text-gray-700 mb-6 leading-relaxed">
        Hello! I'm Rayan, a passionate web developer focused on building modern
        and responsive web applications. I enjoy solving problems and
        continuously learning new technologies to improve my skills.
      </p>

      <h2 className="text-2xl font-semibold mb-3">Skills</h2>

      <ul className="grid grid-cols-2 md:grid-cols-3 gap-3 text-gray-700">
        <li>✅ React</li>
        <li>✅ Next.js</li>
        <li>✅ TypeScript</li>
        <li>✅ Tailwind CSS</li>
        <li>✅ Redux</li>
        <li>✅ Node.js</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-8 mb-3">
        What I’m Currently Learning
      </h2>

      <p className="text-gray-700">
        I'm currently improving my knowledge in advanced React patterns, backend
        integration, and building full-stack applications.
      </p>
    </main>
  );
}
