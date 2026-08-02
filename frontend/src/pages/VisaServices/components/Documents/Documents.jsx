import Container from "../../../../components/common/Container";
import SectionTitle from "../../../../components/common/SectionTitle/SectionTitle";

import DocumentCard from "./DocumentCard";
import { documentsData } from "./documentsData";

const Documents = () => {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <SectionTitle
          subtitle={documentsData.subtitle}
          title={documentsData.title}
          description={documentsData.description}
        />

        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {documentsData.documents.map((document) => (
            <DocumentCard key={document.id} document={document} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Documents;
