import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HomeMotion from "@/components/home/HomeMotion";
import "@/app/home.css";
import "@/app/inner.css";

/** Frame shared by every page except the home page */
export default function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main id="main-content" className="hx ip">
        {children}
      </main>
      <Footer />
      <HomeMotion />
    </>
  );
}
