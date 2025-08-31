import { Link } from "react-router-dom";

export default function CallToAction() {
  return (
    <section className="bg-green-600 text-white py-12 px-4 sm:px-6 md:px-12 rounded-2xl my-20 shadow-xl max-w-screen-xl mx-auto">
      <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
        <div className="md:w-2/3 text-center md:text-left">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight mb-4">
            Bersama Kita Ubah Limbah Jadi Berkah 🌿
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-green-100">
            Kami siap menampung limbah minyak, ampas makanan, hingga roti
            kadaluarsa untuk dimanfaatkan kembali menjadi biodiesel & pakan
            ternak. Mari bergabung bersama kami untuk usaha yang ramah
            lingkungan dan berkelanjutan.
          </p>
        </div>

        <div className="md:w-1/3 flex justify-center md:justify-end">
          <Link
            to={"/kontak"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 md:mt-0 bg-white text-green-700 font-semibold px-5 sm:px-6 py-3 sm:py-4 rounded-xl shadow hover:bg-green-100 transition text-center"
          >
            Hubungi Kami Sekarang
          </Link>
        </div>
      </div>
    </section>
  );
}
