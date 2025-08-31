import React from "react";
import { useNavigate } from "react-router-dom";

export default function Jelantah() {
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
          Edukasi Pengelolaan Minyak Jelantah
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Minyak jelantah adalah minyak goreng bekas yang sering kali dianggap
          limbah rumah tangga dan usaha kuliner. Padahal, jika dibuang
          sembarangan ke saluran air atau tanah, minyak jelantah bisa
          menimbulkan dampak serius terhadap lingkungan maupun kesehatan
          manusia. Edukasi ini hadir untuk meningkatkan kesadaran bersama
          mengenai pentingnya pengelolaan minyak jelantah secara bertanggung
          jawab.
        </p>
      </section>

      <section className="grid md:grid-cols-2 gap-8">
        <div className="bg-gray-100 rounded-2xl shadow p-6 hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-green-700 mb-3">
            Dampak Terhadap Lingkungan
          </h2>
          <p className="text-gray-700">
            Minyak jelantah yang dibuang ke saluran air dapat membentuk lapisan
            lemak di permukaan, sehingga menghambat pertukaran oksigen dan
            membunuh biota air. Jika masuk ke tanah, minyak ini bisa merusak
            struktur tanah dan mencemari sumber air bersih. Efek jangka panjang
            dari pencemaran ini tidak hanya merugikan ekosistem, tetapi juga
            dapat memengaruhi kehidupan manusia yang bergantung pada sumber daya
            tersebut.
          </p>
        </div>

        <div className="bg-gray-100 rounded-2xl shadow p-6 hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-green-700 mb-3">
            Risiko Kesehatan
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Penggunaan ulang minyak jelantah tanpa proses penyaringan dan
            pengolahan yang benar sangat berisiko. Minyak yang sudah dipakai
            berkali-kali dapat mengandung senyawa berbahaya seperti aldehida dan
            radikal bebas yang memicu penyakit degeneratif, termasuk kanker dan
            gangguan jantung. Oleh karena itu, sangat penting untuk tidak
            menggunakan kembali minyak jelantah dalam konsumsi makanan.
          </p>
        </div>

        <div className="bg-gray-100 rounded-2xl shadow p-6 hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-green-700 mb-3">
            Cara Pengumpulan yang Benar
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Salah satu langkah praktis adalah mengumpulkan minyak jelantah dalam
            wadah tertutup yang bersih, seperti botol plastik atau jerigen
            bekas. Hindari mencampurnya dengan limbah lain agar kualitasnya
            tetap terjaga untuk diolah kembali. Banyak komunitas dan lembaga
            kini membuka titik pengumpulan minyak jelantah yang nantinya akan
            dimanfaatkan kembali melalui proses industri.
          </p>
        </div>

        <div className="bg-gray-100 rounded-2xl shadow p-6 hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-green-700 mb-3">
            Potensi Pemanfaatan Kembali
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Minyak jelantah yang sudah terkumpul dapat diolah menjadi berbagai
            produk bermanfaat, seperti biodiesel untuk bahan bakar ramah
            lingkungan, sabun, lilin, bahkan bahan baku industri tertentu.
            Dengan pengolahan yang tepat, limbah ini bukan hanya berkurang
            dampaknya terhadap lingkungan, tetapi juga bisa menghadirkan peluang
            ekonomi baru bagi masyarakat.
          </p>
        </div>

        <div className="bg-gray-100 rounded-2xl shadow p-6 hover:shadow-lg transition md:col-span-2">
          <h2 className="text-2xl font-semibold text-green-700 mb-3">
            Peran Masyarakat
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Pengelolaan minyak jelantah bukan hanya tanggung jawab pemerintah
            atau pelaku usaha, tetapi juga peran aktif masyarakat sangat
            menentukan. Dengan mulai memilah limbah rumah tangga dan
            menyerahkannya ke titik pengumpulan resmi, setiap individu turut
            berkontribusi menjaga lingkungan dan kesehatan bersama. Edukasi
            sejak dini mengenai bahaya minyak jelantah dan manfaat
            pengelolaannya perlu terus ditingkatkan agar kebiasaan positif ini
            menjadi budaya yang berkelanjutan.
          </p>
        </div>
      </section>
    </main>
  );
}
