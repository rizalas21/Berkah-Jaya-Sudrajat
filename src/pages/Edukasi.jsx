import impactJelantah from "../assets/impact-jelantah.jpg";
import tim from "../assets/tim.jpg";
import ampas from "../assets/no2.jpg";
import { Link } from "react-router-dom";

export default function Edukasi() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-12 min-h-[70vh]">
      <h1 className="text-4xl font-bold mb-4 text-green-700 text-center">
        Edukasi Limbah Bahan Sisa
      </h1>

      <p className="text-center text-gray-700 mb-12 max-w-3xl mx-auto text-lg leading-relaxed">
        Limbah minyak jelantah, tepung bekas, dan ampas jika tidak dikelola
        dengan baik dapat menyebabkan pencemaran lingkungan dan masalah
        kesehatan. Di halaman ini, kami ingin berbagi pemahaman mengapa
        pengelolaan limbah yang bertanggung jawab sangat penting untuk masa
        depan bumi dan masyarakat.
      </p>

      <section className="grid md:grid-cols-3 gap-8">
        <div className="bg-white shadow-md rounded-xl hover:shadow-lg transition duration-300">
          <img
            src={impactJelantah}
            alt="Dampak Minyak Jelantah"
            loading="lazy"
            className="w-full h-48 object-cover"
          />
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-2">
              Dampak Minyak Jelantah Dibuang Sembarangan
            </h2>
            <p className="text-gray-600 mb-4">
              Minyak jelantah yang dibuang ke saluran air atau tanah mencemari
              lingkungan, menghalangi sirkulasi oksigen dalam air, serta merusak
              ekosistem dan kesehatan manusia.
            </p>
            <Link
              to="/edukasi/jelantah"
              className="text-green-600 font-medium hover:underline"
            >
              Baca Selengkapnya →
            </Link>
          </div>
        </div>

        <div className="bg-white shadow-md rounded-xl hover:shadow-lg transition duration-300">
          <img
            src={ampas}
            alt="Limbah Tepung dan Ampas"
            loading="lazy"
            className="w-full h-48 object-cover"
          />
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-2">
              Bahaya Limbah Tepung dan Ampas
            </h2>
            <p className="text-gray-600 mb-4">
              Limbah tepung dan ampas yang dibuang sembarangan menimbulkan bau
              busuk, menarik hama, serta dapat mencemari tanah dan sumber air di
              sekitarnya.
            </p>
            <Link
              to="/edukasi/tepungampas"
              className="text-green-600 font-medium hover:underline"
            >
              Baca Selengkapnya →
            </Link>
          </div>
        </div>

        <div className="bg-white shadow-md rounded-xl hover:shadow-lg transition duration-300">
          <img
            src={tim}
            alt="Peran Perusahaan Kami"
            loading="lazy"
            className="w-full h-48 object-cover"
          />
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-2">
              Peran Kami dalam Pengelolaan Limbah
            </h2>
            <p className="text-gray-600 mb-4">
              Kami mengelola limbah dengan bertanggung jawab, mengurangi
              pencemaran, dan mengubah bahan sisa menjadi peluang ekonomi yang
              berkelanjutan.
            </p>
            <Link
              to="/tentang#visimisi"
              className="text-green-600 font-medium hover:underline"
            >
              Baca Selengkapnya →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
