import { Link } from "react-router-dom";

export default function AboutUs() {
  return (
    <section className="bg-gradient-to-r from-green-50 via-white to-green-50 py-12 px-4 sm:px-6 md:px-12 rounded-xl max-w-screen-xl min-h-[80vh]">
      <main className="flex flex-col items-center gap-6 text-gray-800 text-center md:text-left space-y-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-snug">
          Selamat Datang di <br className="sm:hidden" />
          UD Berkah Jaya Sudrajat
        </h2>
        <p className="text-base sm:text-lg md:text-xl max-w-3xl">
          Berkah Jaya Sudrajat adalah perusahaan yang bergerak di bidang
          pembelian dan penyaluran limbah makanan seperti{" "}
          <strong>minyak jelantah</strong>, <strong>Ampas gorengan</strong>, dan{" "}
          <strong>Roti kadaluarsa</strong>. Kami hadir untuk menjembatani antara
          sumber limbah dan industri yang membutuhkan, demi mendukung praktik
          bisnis yang ramah lingkungan dan mengurangi pencemaran limbah makanan.
        </p>
        <Link
          to={"/tentang"}
          className="mt-4 bg-green-600 hover:bg-green-700 text-white text-base sm:text-lg font-semibold px-4 sm:px-6 py-3 rounded-xl shadow-md transition"
        >
          Pelajari Selengkapnya Tentang Berkah Jaya Sudrajat
        </Link>
      </main>
    </section>
  );
}
