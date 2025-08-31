import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-green-100 text-gray-700 pt-10 w-full">
      <div className="px-6 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 max-w-screen-xl mx-auto">
        <div>
          <div className="flex items-center mb-3">
            <img src="/leaf.svg" alt="Logo" className="h-10 mr-2" />
            <div>
              <h2 className="text-lg font-bold leading-tight">BERKAH JAYA</h2>
              <span className="text-base font-bold">SUDRAJAT</span>
            </div>
          </div>
          <p className="text-sm">
            Mengubah limbah menjadi berkah. Kami melayani penjualan dan
            pembelian limbah makanan menjadi bahan bio diesel dan pakan ternak.
          </p>
          <div className="mt-5 w-full">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d441.07604985134293!2d107.79684730886103!3d-6.922965993479303!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68c5681e68f5a5%3A0x6fa2a57cfd4b75dc!2sUD.%20Berkah%20Jaya%20Sudrajat!5e0!3m2!1sid!2sid!4v1756362164887!5m2!1sid!2sid"
              width="100%"
              height="200"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-md"
            ></iframe>
          </div>
        </div>

        <nav>
          <h3 className="font-bold text-lg mb-3">Navigasi</h3>
          <ul className="space-y-2 text-base">
            <li>
              <Link to="/" className="hover:underline">
                Beranda
              </Link>
            </li>
            <li>
              <Link to="/tentang" className="hover:underline">
                Tentang
              </Link>
            </li>
            <li>
              <Link to="/layanan" className="hover:underline">
                Layanan
              </Link>
            </li>
            <li>
              <Link to="/edukasi" className="hover:underline">
                Edukasi
              </Link>
            </li>
            <li>
              <Link to="/kontak" className="hover:underline">
                Kontak
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h3 className="font-bold text-lg mb-3">Kontak</h3>
          <div className="text-base space-y-2">
            <div className="flex items-start">
              <span className="mr-2">📍</span>
              <a
                href="https://www.google.co.id/maps/place/UD.+Berkah+Jaya+Sudrajat"
                className="hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Cinanjung, Kec. Tanjungsari, Kabupaten Sumedang, Jawa Barat
                45362
              </a>
            </div>
            <div className="flex flex-col">
              <a href="https://wa.me/085323999979">
                📞 <span className="hover:underline">+62 853-2399-9979</span>
              </a>
              <a href="mailto:sudrajatpepen85@gmail.com">
                ✉️{" "}
                <span className="hover:underline">
                  sudrajatpepen85@gmail.com
                </span>
              </a>
            </div>
          </div>

          <div className="flex space-x-4 mt-4">
            <a
              href="https://wa.me/628532399979"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src="/whatsapp.svg" alt="WhatsApp" className="h-6" />
            </a>
            <a href="#" aria-label="Instagram">
              <img src="/instagram.svg" alt="Instagram" className="h-6" />
            </a>
            <a
              href="https://www.facebook.com/pepen.sudrajat.2025"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src="/facebook.svg" alt="Facebook" className="h-6" />
            </a>
          </div>
        </div>
      </div>

      <div className="text-center text-sm py-4 border-t border-green-200">
        &copy; {new Date().getFullYear()} Berkah Jaya Sudrajat. All rights
        reserved.
      </div>
    </footer>
  );
}
