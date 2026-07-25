import {
    FaPhoneAlt,
    FaEnvelope,
    FaClock,
    FaWhatsapp,
  } from "react-icons/fa";
  import { CONTACT } from "../../../constants/theme";
  import Container from "../../common/Container";
  
  const TopBar = () => {
    return (
      <div className="hidden lg:block bg-[#0F4C81] text-white">
        <Container>
          <div className="flex h-10 items-center justify-between text-sm">
            <div className="flex items-center gap-6">
              <a
                href={`tel:${CONTACT.phone}`}
                className="flex items-center gap-2 hover:text-orange-300"
              >
                <FaPhoneAlt />
                {CONTACT.phone}
              </a>
  
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-center gap-2 hover:text-orange-300"
              >
                <FaEnvelope />
                {CONTACT.email}
              </a>
  
              <div className="flex items-center gap-2">
                <FaClock />
                {CONTACT.timing}
              </div>
            </div>
  
            <a
              href={`https://wa.me/${CONTACT.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 hover:text-green-300"
            >
              <FaWhatsapp />
              WhatsApp
            </a>
          </div>
        </Container>
      </div>
    );
  };
  
  export default TopBar;