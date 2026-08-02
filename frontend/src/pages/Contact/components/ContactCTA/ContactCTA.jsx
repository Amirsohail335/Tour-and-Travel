import { Link } from "react-router-dom";

import Container from "../../../../components/common/Container/Container";

const ContactCTA = ({
  badge,
  title,
  description,
  primaryButton,
  secondaryButton,
}) => {
  return (
    <section className="bg-[#0F4C81] py-20">
      <Container>
        <div className="rounded-3xl bg-gradient-to-r from-[#0F4C81] to-[#145DA0] p-12 text-center">
          <span className="inline-block rounded-full bg-[#D4AF37]/20 px-5 py-2 text-sm font-semibold text-[#D4AF37]">
            {badge}
          </span>

          <h2 className="mt-6 text-4xl font-bold text-white">{title}</h2>

          <p className="mx-auto mt-6 max-w-3xl text-slate-200">{description}</p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">
            <Link
              to={primaryButton.link}
              className="rounded-xl bg-[#D4AF37] px-8 py-4 font-semibold text-[#0F4C81]"
            >
              {primaryButton.text}
            </Link>

            <Link
              to={secondaryButton.link}
              className="rounded-xl border border-white px-8 py-4 font-semibold text-white"
            >
              {secondaryButton.text}
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ContactCTA;
