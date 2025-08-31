import { useNavigate } from "react-router-dom";

export default function TepungAmpas() {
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
          Edukasi Pengelolaan Limbah Ampas & Tepung
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Limbah ampas dan tepung sering dihasilkan dari industri makanan,
          khususnya usaha pengolahan kedelai, singkong, gandum, dan olahan
          pangan lainnya. Jika tidak dikelola dengan baik, limbah ini dapat
          menimbulkan masalah lingkungan sekaligus kesehatan. Edukasi ini hadir
          untuk memberikan wawasan mengenai dampak, cara pengelolaan, serta
          potensi pemanfaatan limbah ampas dan tepung.
        </p>
      </section>

      <section className="grid md:grid-cols-2 gap-8">
        <div className="bg-gray-100 rounded-2xl shadow p-6 hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-green-700 mb-3">
            Dampak Terhadap Lingkungan
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Limbah ampas dan tepung yang dibuang sembarangan dapat menimbulkan
            bau tidak sedap, mencemari air, serta memicu berkembangnya bakteri
            berbahaya. Kandungan organiknya yang tinggi juga dapat menimbulkan
            pencemaran jika masuk ke sungai atau saluran air, sehingga kualitas
            lingkungan sekitar menjadi menurun.
          </p>
        </div>

        <div className="bg-gray-100 rounded-2xl shadow p-6 hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-green-700 mb-3">
            Risiko Kesehatan
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Limbah tepung dan ampas yang menumpuk dapat menjadi media tumbuhnya
            jamur serta mikroorganisme berbahaya. Hal ini bisa memicu alergi,
            penyakit kulit, hingga gangguan pernapasan bagi masyarakat sekitar
            jika tidak ditangani dengan benar.
          </p>
        </div>

        <div className="bg-gray-100 rounded-2xl shadow p-6 hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-green-700 mb-3">
            Cara Pengelolaan yang Tepat
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Limbah ampas dapat difermentasi menjadi pakan ternak, kompos, atau
            bahan bakar biomassa. Sedangkan limbah tepung dapat diolah kembali
            menjadi bahan campuran pakan, atau diolah melalui proses industri
            tertentu agar tidak terbuang sia-sia. Penyimpanan dalam wadah
            tertutup sebelum diolah sangat disarankan agar tidak menimbulkan
            polusi bau.
          </p>
        </div>

        <div className="bg-gray-100 rounded-2xl shadow p-6 hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-green-700 mb-3">
            Potensi Pemanfaatan Kembali
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Ampas kedelai misalnya, bisa diolah menjadi tempe gembus atau pakan
            ternak. Ampas singkong dapat dijadikan bahan bioetanol. Sementara
            limbah tepung bisa dimanfaatkan sebagai bahan campuran bioplastik
            ramah lingkungan. Dengan pengolahan yang tepat, limbah ini bisa
            menghadirkan nilai tambah dan membuka peluang usaha baru.
          </p>
        </div>

        <div className="bg-gray-100 rounded-2xl shadow p-6 hover:shadow-lg transition md:col-span-2">
          <h2 className="text-2xl font-semibold text-green-700 mb-3">
            Peran Masyarakat
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Masyarakat memiliki peran penting dalam memilah limbah organik dan
            non-organik. Dengan menyerahkan limbah ampas dan tepung ke pihak
            pengelola atau komunitas yang berkompeten, kita bisa ikut menjaga
            lingkungan sekaligus mendukung ekonomi sirkular. Edukasi
            berkelanjutan tentang pengelolaan limbah ini juga perlu diterapkan
            agar menjadi kebiasaan positif di kehidupan sehari-hari.
          </p>
        </div>
      </section>
    </main>
  );
}
