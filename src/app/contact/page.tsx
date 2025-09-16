import Image from "next/image";

export default function ContactPage() {
  return (
    <section className="text-center">
      <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
      <p className="text-lg text-gray-700 mb-6">
        Have questions or ideas? We’d love to hear from you! Reach us anytime at{" "}
        <span className="font-semibold">info@example.com</span> or connect with us
        on social media.
      </p>

      <Image
        src="/contact.jpg"
        alt="Contact Image"
        width={600}
        height={400}
        className="rounded-lg shadow-lg mx-auto"
      />
    </section>
  );
}
