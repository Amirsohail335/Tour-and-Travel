import SectionTitle from "../../../../components/common/SectionTitle/SectionTitle";

import InfoCard from "./InfoCard";
import { contactData } from "./contactData";

const ContactInfo = () => {
  return (
    <div>
      <SectionTitle
        alignment="left"
        subtitle={contactData.subtitle}
        title={contactData.title}
        description={contactData.description}
      />

      <div className="mt-10 space-y-5">
        {contactData.info.map((item) => (
          <InfoCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default ContactInfo;
