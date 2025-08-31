import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="px-6 sm:px-6 md:px-[5%] min-h-[80vh] flex flex-col justify-center">
      <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight text-left">
        Mengubah Limbah <br />
        <span className="ml-0">Menjadi Berkah</span>
      </h1>
      <p className="mt-4 sm:mt-6 text-lg sm:text-2xl md:text-3xl">
        Kami mengubah limbah industri makanan <br className="hidden sm:block" />
        <span>menjadi bahan biodiesel dan pakan ternak</span>
      </p>
      <Link
        to={"/layanan"}
        className="inline-block mt-6 sm:mt-8 text-base sm:text-xl md:text-2xl rounded-xl bg-green-600 px-5 py-3 text-white text-center cursor-pointer hover:bg-green-700 transition duration-200 sm:w-fit w-full"
      >
        Pelajari Lebih Lanjut
      </Link>
    </section>
  );
}
