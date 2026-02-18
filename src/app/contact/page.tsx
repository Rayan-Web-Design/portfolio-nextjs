export default function Contact() {
  return (
    <main className="max-w-3xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-6 text-center">Contact Me</h1>

      <p className="text-center text-gray-600 mb-8">
        Feel free to contact me for collaboration or job opportunities.
      </p>

      <form className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Your Name"
          className="border p-3 rounded"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="border p-3 rounded"
        />

        <textarea
          placeholder="Your Message"
          rows={5}
          className="border p-3 rounded"
        />

        <button
          type="submit"
          className="bg-black text-white p-3 rounded hover:opacity-80"
        >
          Send Message
        </button>
      </form>

      <div className="mt-10 text-center">
        <p>Email: rayanais@gmail.com</p>
        <p>GitHub: github.com/rayan-web</p>
        <p>LinkedIn: linkedin.com/in/rayanweb</p>
      </div>
    </main>
  );
}
