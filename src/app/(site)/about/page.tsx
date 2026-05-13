

import { About } from "@/components/home/About";
import { Specialities } from "@/components/home/Specialities";
import { Testimonials } from "@/components/home/Testimonials";
import { PageHeader } from "@/components/layout/PageHeader";




export default function AboutPage() {
  

  return (
    <>
      <PageHeader
        eyebrow="Sree Annam Travels"
        title="About Sree Annam Travels"
        subtitle="A decade of comfortable, trusted journeys across Tamil Nadu."
      />
      <About withCta />
      <Specialities />
      <Testimonials />
    </>
  );
}
