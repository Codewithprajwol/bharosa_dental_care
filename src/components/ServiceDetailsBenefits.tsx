import type { ServiceData } from "@/lib/getService";
import ScrollReveal from "@/components/ScrollReveal";
import {
  Smile,
  Leaf,
  Zap,
  Heart,
  Wind,
  Shield,
  CheckCircle,
  Sparkles,
  Lock,
  TrendingUp,
  Ban,
  Utensils,
  Award,
  Users,
  User,
  AlertCircle,
  TrendingDown,
  Stethoscope,
} from "lucide-react";

type ServiceDetailsBenefitsProps = {
  service: ServiceData;
};

const iconMap: Record<string, React.ComponentType<{ size: number; className: string }>> = {
  Smile,
  Leaf,
  Zap,
  Heart,
  Wind,
  Shield,
  CheckCircle,
  Sparkles,
  Lock,
  TrendingUp,
  Ban,
  Utensils,
  Award,
  Users,
  User,
  AlertCircle,
  TrendingDown,
  Stethoscope,
};

export default function ServiceDetailsBenefits({ service }: ServiceDetailsBenefitsProps) {
  return (
    <section className="section-padding bg-clinic-soft" aria-labelledby="service-details-heading">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <ScrollReveal effect="fade-up" className="rounded-2xl border border-primary/15 bg-white/85 p-7 shadow-[0_8px_26px_rgba(11,34,78,0.10)]">
          <h2 id="service-details-heading" className="text-2xl font-bold text-secondary sm:text-3xl">
            Treatment Details
          </h2>
          <p className="mt-4 leading-relaxed text-text-muted">{service.details}</p>
        </ScrollReveal>

        <ScrollReveal effect="scale-in" delay={0.06} className="rounded-2xl border border-primary/15 bg-white/90 p-7 shadow-[0_8px_26px_rgba(11,34,78,0.10)]">
          <h3 className="text-2xl font-bold text-secondary sm:text-3xl">Benefits</h3>
          <ul className="mt-5 space-y-3">
            {service.benefits.map((benefit, index) => {
              const IconComponent = iconMap[benefit.icon];
              return (
                <li key={`${benefit.text}-${index}`} className="flex items-start gap-3 text-text-muted">
                  {IconComponent ? (
                    <IconComponent size={20} className="mt-1 flex-shrink-0 text-primary" aria-hidden="true" />
                  ) : null}
                  <span>{benefit.text}</span>
                </li>
              );
            })}
          </ul>
        </ScrollReveal>
      </div>
    </section>
  );
}
