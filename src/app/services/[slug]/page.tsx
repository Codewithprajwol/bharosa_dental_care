import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceHero from "@/components/ServiceHero";
import ServiceOverview from "@/components/ServiceOverview";
import ServiceProcess from "@/components/ServiceProcess";
import ServiceDetailsBenefits from "@/components/ServiceDetailsBenefits";
import ServiceGallery from "@/components/ServiceGallery";
import ServiceFAQ from "@/components/ServiceFAQ";
import ServiceCTA from "@/components/ServiceCTA";
import { getServiceBySlug, getServiceSlugs } from "@/lib/getService";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found",
      description: "The requested service could not be found.",
    };
  }

  return {
    title: service.seo.title,
    description: service.seo.description,
    keywords: service.seo.keywords,
    openGraph: {
      title: service.seo.title,
      description: service.seo.description,
      images: [service.seo.ogImage],
    },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <ServiceHero service={service} />
      <ServiceOverview service={service} />
      <ServiceProcess service={service} />
      <ServiceDetailsBenefits service={service} />
      <ServiceGallery service={service} />
      <ServiceFAQ service={service} />
      <ServiceCTA service={service} />
    </>
  );
}

export const dynamicParams = false;
