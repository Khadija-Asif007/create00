import Image from "next/image";

export default function AboutPage() {
  return (
    <section className="text-center">
      <h1 className="text-3xl font-bold mb-4">About Us</h1>
      <p className="text-lg text-gray-700 mb-6">
        We are a passionate team of developers and designers who love building
        simple yet powerful digital products. With a focus on quality and
        innovation, we aim to help businesses grow online.
      </p>

      <Image
        src="/about.jpg"
        alt="About Image"
        width={600}
        height={400}
        className="rounded-lg shadow-lg mx-auto"
      />
    </section>
  );
}
