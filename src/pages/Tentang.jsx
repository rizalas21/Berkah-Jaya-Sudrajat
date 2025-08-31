export default function Tentang() {
  return (
    <main className="max-w-screen-xl px-6 py-12 mx-auto bg-white text-gray-800">
      <section className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold text-green-800 mb-4">
          TENTANG KAMI
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Kenali lebih dekat siapa kami, visi misi kami, dan orang-orang di
          balik perjalanan ini.
        </p>
      </section>

      <section className="mb-16 border-t pt-10">
        <h2 className="text-2xl font-semibold mb-4 text-center md:text-left">
          Founder & CEO
        </h2>
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 text-center md:text-left">
          <img
            src="/ceo.jpeg"
            alt="CEO"
            className="w-48 h-48 rounded-full object-cover border border-gray-300 shadow-md hover:shadow-lg transition"
          />
          <div>
            <h3 className="text-xl font-bold">Pepen Sudrajat</h3>
            <p className="text-sm mt-2 text-gray-600 max-w-xl">
              Pak Pepen adalah sosok di balik visi besar perusahaan ini. Dengan
              semangat tinggi terhadap keberlanjutan dan inovasi, ia memimpin
              perusahaan dalam mengubah limbah makanan menjadi solusi nyata yang
              bermanfaat bagi industri dan masyarakat.
            </p>
          </div>
        </div>
      </section>

      <section className="mb-16 border-t pt-10">
        <h2 className="text-2xl font-semibold mb-4 text-center md:text-left">
          Koordinator Lapangan
        </h2>
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 text-center md:text-left">
          <img
            src="/iqbal.jpeg"
            alt="Koordinator Lapangan"
            className="w-48 h-48 rounded-full object-cover border border-gray-300 shadow-md hover:shadow-lg transition"
          />
          <div>
            <h3 className="text-xl font-bold">M. Iqbal Sudrajat</h3>
            <p className="text-sm mt-2 text-gray-600 max-w-xl">
              Sebagai tangan kanan CEO, pak Iqbal bertanggung jawab atas
              pelaksanaan kegiatan operasional di lapangan. Ia memastikan setiap
              inisiatif berjalan lancar dan sesuai dengan visi yang telah
              ditetapkan.
            </p>
          </div>
        </div>
      </section>

      <section
        className="grid md:grid-cols-2 gap-10 border-t pt-10"
        id="visimisi"
      >
        <div>
          <h2 className="text-xl font-bold mb-2 text-green-800">Visi Kami</h2>
          <p className="text-gray-700 text-sm">
            Menjadi perusahaan terdepan dalam penyaluran dan perdagangan bahan
            sisa bernilai guna seperti minyak jelantah, Ampas, roti kadaluarsa,
            dan tepung bekas, yang berkomitmen untuk memberikan dampak positif
            bagi lingkungan dan masyarakat. Kami percaya bahwa bahan sisa
            bukanlah akhir dari sebuah proses, tetapi awal dari peluang yang
            lebih besar untuk dimanfaatkan secara bertanggung jawab.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-bold mb-2 text-green-800">Misi Kami</h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-700 text-sm">
            <li>
              Menjalin kerja sama yang berkelanjutan dengan outlet, toko, dan
              pelaku usaha untuk membeli bahan sisa yang masih bernilai.
            </li>
            <li>
              Menyalurkan bahan tersebut kepada mitra industri atau pengepul
              yang berizin dan terpercaya.
            </li>
            <li>
              Mendorong praktik bisnis yang peduli lingkungan dengan membantu
              mengurangi limbah yang berpotensi mencemari tanah dan air.
            </li>
            <li>
              Memberdayakan masyarakat lokal melalui kemitraan dan peluang
              ekonomi dari kegiatan pengumpulan dan distribusi bahan sisa.
            </li>
            <li>
              Menjadi penghubung antara pelaku usaha kecil dan industri besar
              dalam menciptakan rantai pasok yang efisien dan saling
              menguntungkan.
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
