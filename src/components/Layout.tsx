import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbare/Navbar";
import Testimonials from "./sections/Testimonials";
import ContactSection from "./sections/ContactSection";
import Footer from "./Footer/Footer";
import NosPartenaires from "./sections/NosPartenaires";

export default function Layout() {
  const location = useLocation();

  return (
    <>
      <Navbar />
      <Outlet /> 

      {location.pathname === "/" && (
        <>
          <NosPartenaires />
          <div id="testimonials">
            {" "}
            <Testimonials />
          </div>

          <div id="contact">
            {" "}
            <ContactSection />
          </div>
        </>
      )}
      <Footer />
    </>
  );
}
