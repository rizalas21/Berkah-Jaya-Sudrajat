export default function Layanan() {
  return (
    <main className="w-screen-xl px-6 py-12 mx-auto bg-white text-gray-800">
      <section className="text-center mb-12">
        <h1 className="text-4xl sm:text-5xl font-bold text-green-800 mb-4">
          LAYANAN KAMI
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Kami siap membeli dan menjual berbagai bahan sisa seperti minyak
          jelantah, Ampas, Roti kadaluarsa, dan tepung bekas. Dengan begitu,
          kami ikut membantu mengurangi potensi pencemaran limbah serta
          mendukung pemanfaatan ulang bahan yang masih bernilai.
        </p>
      </section>

      <section className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="border rounded-lg p-6 shadow-sm hover:shadow-md transition">
          <img
            src="/minyak-jelantah.jpeg"
            alt="Minyak Jelantah"
            className="w-full h-40 object-cover rounded mb-4"
          />
          <h2 className="text-lg font-semibold mb-2">Minyak Jelantah</h2>
          <p className="text-gray-600 text-sm">
            Kami menerima minyak jelantah dari berbagai outlet, rumah makan, dan
            UMKM, untuk kemudian kami distribusikan ke pihak-pihak yang telah
            bekerja sama dengan kami.
          </p>
        </div>

        <div className="border rounded-lg p-6 shadow-sm hover:shadow-md transition">
          <img
            src="/dedek.jpeg"
            alt="Ampas"
            className="w-full h-40 object-cover rounded mb-4"
          />
          <h2 className="text-lg font-semibold mb-2">Ampas</h2>
          <p className="text-gray-600 text-sm">
            Kami siap membeli Ampas dari toko, distributor, atau pabrik. Ampas
            yang kami kumpulkan kami pasok kembali kepada pengepul atau mitra
            industri.
          </p>
        </div>

        <div className="border rounded-lg p-6 shadow-sm hover:shadow-md transition">
          <img
            src="/roti-bs.jpeg"
            alt="Roti BS"
            className="w-full h-40 object-cover rounded mb-4"
          />
          <h2 className="text-lg font-semibold mb-2">Roti kadaluarsa</h2>
          <p className="text-gray-600 text-sm">
            Kami menerima Roti kadaluarsa (barang sortiran, kadaluarsa, atau
            rusak kemasan) dari berbagai sumber, untuk disalurkan kembali ke
            mitra yang telah bekerja sama dengan kami.
          </p>
        </div>

        <div className="border rounded-lg p-6 shadow-sm hover:shadow-md transition">
          <img
            src="/tepung.jpeg"
            alt="Tepung Bekas"
            className="w-full h-40 object-cover rounded mb-4"
          />
          <h2 className="text-lg font-semibold mb-2">Tepung Bekas</h2>
          <p className="text-gray-600 text-sm">
            Kami juga menerima tepung bekas atau sisa produksi dari pabrik
            maupun distributor. Barang ini kemudian kami distribusikan ke pihak
            yang membutuhkan, untuk dimanfaatkan kembali secara bertanggung
            jawab.
          </p>
        </div>
      </section>

      <section className="text-center mt-16">
        <p className="text-gray-700 max-w-xl mx-auto">
          Melalui setiap transaksi, kami membantu para mitra dalam mengelola
          sisa bahan secara aman dan efisien, sekaligus ikut andil dalam upaya
          pengurangan potensi pencemaran lingkungan.
        </p>
      </section>
    </main>
  );
}
