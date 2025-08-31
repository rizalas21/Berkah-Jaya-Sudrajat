export default function Product() {
  return (
    <section className="py-20 bg-green-50">
      <div className="max-w-screen-xl mx-auto px-6 md:px-10 flex flex-col items-center text-center gap-6">
        <h2 className="text-3xl md:text-4xl font-bold text-green-800">
          Kami Siap Membeli Limbah Makanan Anda
        </h2>
        <p className="text-lg md:text-xl max-w-2xl text-gray-700">
          Jenis-jenis limbah makanan yang kami tampung untuk disalurkan ke
          industri sebagai bahan baku ramah lingkungan.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-6 mt-10 w-full">
          <div className="flex flex-col bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <img
              src="/minyak-jelantah.jpeg"
              alt="Minyak Jelantah"
              className="h-50 w-full object-cover rounded-md mb-4"
            />
            <h3 className="text-xl font-semibold text-green-800 mb-2">
              Minyak Jelantah
            </h3>
            <p className="text-gray-700">
              Kami menerima minyak jelantah dari outlet, restoran, dan UMKM
              dalam jumlah kecil maupun besar untuk disalurkan ke pabrik
              industri.
            </p>
          </div>
          <div className="flex flex-col bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <img
              src="/dedek.jpeg"
              alt="Dedek"
              className="h-50 w-full object-cover rounded-md mb-4"
            />
            <h3 className="text-xl font-semibold text-green-800 mb-2">
              Ampas / Dedek Gorengan
            </h3>
            <p className="text-gray-700">
              Sisa tepung dan minyak dari proses menggoreng bekas makanan kami
              pisahkan, Ampasnya untuk pakan, minyaknya untuk industri.
            </p>
          </div>
          <div className="flex flex-col bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <img
              src="/tepung.jpeg"
              alt="Tepung"
              className="h-50 w-full object-cover rounded-md mb-4"
            />
            <h3 className="text-xl font-semibold text-green-800 mb-2">
              Tepung
            </h3>
            <p className="text-gray-700">
              Kami menampung tepung sisa dari hasil produksi makanan seperti
              ayam goreng dan sejenisnya, untuk dimanfaatkan kembali sebagai
              bahan campuran pakan ternak.
            </p>
          </div>
          <div className="flex flex-col bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <img
              src="/roti-bs.jpeg"
              alt="Roti BS"
              className="h-50 w-full object-cover rounded-md mb-4"
            />
            <h3 className="text-xl font-semibold text-green-800 mb-2">
              Roti kadaluarsa
            </h3>
            <p className="text-gray-700">
              Roti kadaluarsa kami tampung untuk kebutuhan pakan ternak.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
