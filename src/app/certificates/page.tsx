import { config } from "@/data/config";
import { CERTIFICATES } from "@/data/certificates";
import { PageHeader, PageShell } from "@/components/page/page-shell";
import CertificateGrid from "./certificate-grid";

export const metadata = {
  title: `Certificates | ${config.author}`,
  description: `Certificates and achievements earned by ${config.author}.`,
};

export default function CertificatesPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Certificates"
        title="Certificates & Achievements"
        description="Courses, workshops and competitions I've completed. Click a certificate to view it full size."
      />
      <CertificateGrid certificates={CERTIFICATES} />
    </PageShell>
  );
}
