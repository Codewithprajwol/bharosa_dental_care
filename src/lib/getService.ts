import servicesData from "@/data/services.json";

export type ServiceProcessStep = {
  title: string;
  desc: string;
};

export type ServiceFaq = {
  q: string;
  a: string;
};

export type ServiceBenefit = {
  text: string;
  icon: string;
};

export type ServiceData = {
  slug: string;
  category: string;
  seo: {
    title: string;
    description: string;
    keywords: string[];
    ogImage: string;
  };
  title: string;
  description: string;
  heroImage: string;
  overview: string;
  process: ServiceProcessStep[];
  details: string;
  benefits: ServiceBenefit[];
  gallery: string[];
  faqs: ServiceFaq[];
  cta: {
    title: string;
    description: string;
  };
};

const services = servicesData as ServiceData[];

export function getAllServices(): ServiceData[] {
  return services;
}

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return services.find((service) => service.slug === slug);
}

export function getServiceSlugs(): string[] {
  return services.map((service) => service.slug);
}
