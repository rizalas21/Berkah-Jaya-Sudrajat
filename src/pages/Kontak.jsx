import { faEnvelope, faPhone } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";

export default function Kontak() {
  const [data, setData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = data.subject || "Hello";
    const body = `Nama: ${data.name}\nEmail: ${data.email}\n\n ${data.message}`;
    const mailto = `mailto:sudrajatpepen85@gmail.com?subject=${subject}&body=${body}`;
    window.location.href = mailto;
  };

  return (
    <main className="bg-green-50 flex justify-center px-5 py-10">
      <div className="bg-white w-full max-w-5xl px-6 py-8 md:px-10 md:py-12 shadow-lg rounded-xl space-y-6">
        <h1 className="text-3xl md:text-4xl font-bold text-green-900 text-center">
          Kontak
        </h1>

        <div className="flex flex-col md:flex-row gap-8 md:gap-12">
          <section className="space-y-4 md:w-1/2">
            <h3 className="text-2xl font-bold text-green-900">Kontak</h3>
            <p className="text-lg">
              Cinanjung, Kec. Tanjungsari, Kabupaten
              <br />
              <span>Sumedang, Jawa Barat 45362</span>
            </p>
            <div className="flex gap-2 items-center">
              <FontAwesomeIcon icon={faPhone} className="text-green-900" />
              <a href="https://wa.me/085323999979" className="hover:underline">
                +62 853-2399-9979
              </a>
            </div>
            <div className="flex gap-2 items-center">
              <FontAwesomeIcon icon={faEnvelope} className="text-green-900" />
              <a
                className="hover:underline"
                href="mailto:sudrajatpepen85@gmail.com"
              >
                sudrajatpepen85@gmail.com
              </a>
            </div>
          </section>

          <form
            className="flex flex-col gap-4 md:w-1/2"
            onSubmit={handleSubmit}
          >
            <h3 className="text-2xl font-bold text-green-900">Form Kontak</h3>
            <input
              type="text"
              className="px-3 py-2 border rounded-lg border-gray-300"
              placeholder="Name"
              name="name"
              onChange={handleChange}
            />
            <input
              type="email"
              className="px-3 py-2 border rounded-lg border-gray-300"
              placeholder="Email"
              name="email"
              onChange={handleChange}
            />
            <input
              type="text"
              className="px-3 py-2 border rounded-lg border-gray-300"
              placeholder="Subject"
              name="subject"
              onChange={handleChange}
            />
            <textarea
              rows="4"
              className="px-3 py-2 border rounded-lg border-gray-300"
              placeholder="Message"
              name="message"
              onChange={handleChange}
            />
            <button
              type="submit"
              className="self-start px-5 py-2 bg-green-800 text-white rounded-lg text-lg font-medium hover:bg-green-900"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
