import Image from "next/image";

export default function HomePage() {
  return (
    <section className="text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to My Website</h1>
      <p className="text-lg text-gray-700 mb-6">
        We create modern, responsive websites using the latest technologies like
        Next.js and Tailwind CSS. Our goal is to deliver fast, clean, and
        user-friendly web solutions.
      </p>

      <Image
        src="/home.jpg"
        alt="Home Image"
        width={600}
        height={400}
        className="rounded-lg shadow-lg mx-auto"
      />
    </section>
  );
}
