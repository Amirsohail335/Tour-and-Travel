import {
    FaFacebookF,
    FaInstagram,
    FaWhatsapp,
    FaPhoneAlt,
    FaEnvelope,
    FaMapMarkerAlt,
  } from "react-icons/fa";
  import { Link } from "react-router-dom";
  
  const Footer = () => {
    return (
      <footer className="bg-slate-950 text-slate-300">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-2 lg:grid-cols-4">
          {/* Company */}
          <div>
            <h3 className="text-2xl font-bold text-white">
              Dot Cyber & Travels
            </h3>
  
            <p className="mt-5 leading-7">
              Your trusted destination for Hajj & Umrah, Travel Packages,
              Flight Booking, Visa Services, and Digital Government Services.
            </p>
  
            <div className="mt-6 flex gap-4">
              <a href="#">
                <FaFacebookF />
              </a>
  
              <a href="#">
                <FaInstagram />
              </a>
  
              <a
                href="https://wa.me/917250323786"
                target="_blank"
                rel="noreferrer"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>
  
          {/* Quick Links */}
          <div>
            <h4 className="mb-5 text-xl font-semibold text-white">
              Quick Links
            </h4>
  
            <ul className="space-y-3">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/packages">Packages</Link></li>
              <li><Link to="/visa-services">Visa Services</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
  
          {/* Services */}
          <div>
            <h4 className="mb-5 text-xl font-semibold text-white">
              Our Services
            </h4>
  
            <ul className="space-y-3">
              <li>Hajj & Umrah</li>
              <li>Flight Booking</li>
              <li>Visa Assistance</li>
              <li>Passport Services</li>
              <li>Cyber Services</li>
            </ul>
          </div>
  
          {/* Contact */}
          <div>
            <h4 className="mb-5 text-xl font-semibold text-white">
              Contact
            </h4>
  
            <ul className="space-y-4">
              <li className="flex gap-3">
                <FaPhoneAlt className="mt-1" />
                +91 72503 23786
              </li>
  
              <li className="flex gap-3">
                <FaEnvelope className="mt-1" />
                dotcybertravels@gmail.com
              </li>
  
              <li className="flex gap-3">
                <FaMapMarkerAlt className="mt-1" />
                Sher Bazar, Near Coal Depot,
                Gopalganj, Bihar - 841407
              </li>
            </ul>
          </div>
        </div>
  
        <div className="border-t border-slate-800 py-6 text-center text-sm">
          © {new Date().getFullYear()} Dot Cyber & Travels. All Rights Reserved.
        </div>
      </footer>
    );
  };
  
  export default Footer;