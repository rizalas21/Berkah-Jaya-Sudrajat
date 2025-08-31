import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";

export default function Layout({ children }) {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <div className="min-h-screen w-full bg-green-50 overflow-x-hidden">
        {children}
      </div>

      <Footer />
    </>
  );
}
