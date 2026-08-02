import Container from "../../../../components/common/Container";
import SectionTitle from "../../../../components/common/SectionTitle/SectionTitle";

const GoogleMap = () => {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <SectionTitle
          subtitle="Find Us"
          title="Visit Our Office"
          description="Visit our office or contact us online. We're always happy to help you plan your next journey."
        />

        <div className="mt-14 overflow-hidden rounded-3xl shadow-xl">
          <iframe
            title="Dot Cyber & Travels Location"
            src="https://www.google.com/maps?q=Mithapur,Patna,Bihar&output=embed"
            width="100%"
            height="500"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            className="border-0"
          />
        </div>
      </Container>
    </section>
  );
};

export default GoogleMap;
