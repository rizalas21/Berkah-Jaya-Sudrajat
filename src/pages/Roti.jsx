import React from "react";
import { useNavigate } from "react-router-dom";

export default function Roti() {
  const navigate = useNavigate();

  return (
    <main className="w-screen min-h-screen bg-white text-gray-800 px-6 py-12">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 flex items-center gap-2 px-4 py-2 bg-green-700 text-white rounded-xl shadow hover:bg-green-800 transition"
      >
        ← Kembali
      </button>

      <section className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold text-green-800 mb-4">
          Edukasi Pengelolaan Roti Kadaluarsa
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Roti kadaluarsa sering dianggap sampah dan dibuang begitu saja.
          Padahal, jika dikelola dengan benar, limbah ini bisa dimanfaatkan
          kembali dan memiliki potensi ekonomi. Edukasi ini bertujuan untuk
          meningkatkan kesadaran dalam mengelola roti kadaluarsa secara aman,
          higienis, dan bermanfaat.
        </p>
      </section>

      <section className="grid md:grid-cols-2 gap-8">
        <div className="bg-gray-100 rounded-2xl shadow p-6 hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-green-700 mb-3">
            Dampak Terhadap Lingkungan
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Roti kadaluarsa yang dibuang sembarangan dapat menimbulkan bau tidak
            sedap, menjadi sarang serangga, dan mencemari lingkungan sekitar.
            Kandungan organiknya yang tinggi juga mempercepat proses pembusukan
            dan berpotensi menghasilkan gas metana jika menumpuk di TPA.
          </p>
        </div>

        <div className="bg-gray-100 rounded-2xl shadow p-6 hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-green-700 mb-3">
            Risiko Kesehatan
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Konsumsi roti yang sudah melewati tanggal kadaluarsa dapat berisiko
            menyebabkan keracunan makanan, diare, dan infeksi pencernaan akibat
            pertumbuhan jamur serta bakteri berbahaya. Karena itu, roti
            kadaluarsa tidak boleh dikonsumsi secara langsung.
          </p>
        </div>

        <div className="bg-gray-100 rounded-2xl shadow p-6 hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-green-700 mb-3">
            Cara Pengelolaan yang Tepat
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Roti kadaluarsa sebaiknya dipisahkan dari sampah lain dan
            dikumpulkan di wadah tertutup. Jika dalam jumlah besar, roti bisa
            disalurkan ke pihak pengelola limbah organik untuk diolah menjadi
            pakan ternak atau bahan baku industri. Dengan begitu, limbah ini
            tetap bisa dimanfaatkan dan tidak mencemari lingkungan.
          </p>
        </div>

        <div className="bg-gray-100 rounded-2xl shadow p-6 hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-green-700 mb-3">
            Potensi Pemanfaatan Kembali
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Roti kadaluarsa dapat diolah menjadi pakan ternak melalui proses
            fermentasi, bahan kompos untuk pertanian, bahkan diolah kembali
            menjadi bioetanol sebagai sumber energi terbarukan. Dengan inovasi
            yang tepat, limbah roti bisa bernilai guna tinggi.
          </p>
        </div>

        <div className="bg-gray-100 rounded-2xl shadow p-6 hover:shadow-lg transition md:col-span-2">
          <h2 className="text-2xl font-semibold text-green-700 mb-3">
            Peran Masyarakat
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Masyarakat dapat berperan dengan cara tidak membuang roti kadaluarsa
            sembarangan, melainkan menyerahkannya ke komunitas atau lembaga
            pengelola limbah organik. Selain itu, penting juga meningkatkan
            kesadaran dalam membeli roti sesuai kebutuhan agar mengurangi jumlah
            roti terbuang.
          </p>
        </div>
      </section>
    </main>
  );
}
