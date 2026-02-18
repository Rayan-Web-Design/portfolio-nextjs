import Image from "next/image";

type Props = {
  title: string;
  description: string;
  image: string;
  github: string;
};

export default function ProjectCard({
  title,
  description,
  image,
  github,
}: Props) {
  return (
    <div className="border rounded-xl overflow-hidden shadow hover:shadow-lg transition">
      <Image
        src={image}
        alt={title}
        width={600}
        height={400}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">
        <h2 className="text-xl font-semibold mb-2">{title}</h2>

        <p className="text-gray-600 mb-4">{description}</p>

        <a
          href={github}
          target="_blank"
          className="inline-block bg-black text-white px-4 py-2 rounded hover:opacity-80"
        >
          View Code
        </a>
      </div>
    </div>
  );
}
