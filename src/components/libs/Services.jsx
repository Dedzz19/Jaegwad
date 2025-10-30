import { ImageWithFallback } from "../ui/ImageWithFallback";
import { Sparkles, RefreshCw, CheckCircle2 } from "lucide-react";
import { Button } from "../ui/Button";

const services = [
  {
    icon: Sparkles,
    title: "Bespoke Creation",
    features: [
      "Custom design consultation",
      "Premium leather selection",
      "Handcrafted by master artisans",
      "Unique, one-of-a-kind pieces",
    ],
  },
  {
    icon: RefreshCw,
    title: "Expert Refurbishing",
    features: [
      "Restoration of worn leather goods",
      "Color renewal and conditioning",
      "Hardware replacement and repair",
      "Extended product lifespan",
    ],
  },
];

export function Services() {
  return (
    <section className="py-20 bg-neutral-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image Side */}
            <div className="relative">
              <div className="aspect-[4/5] rounded-lg overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1739664664067-310787d23cff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZWF0aGVyJTIwY3JhZnRzbWFuc2hpcCUyMHdvcmtzaG9wfGVufDF8fHx8MTc2MTYyODMzM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Leather Craftsmanship"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-red-600 rounded-lg -z-10"></div>
            </div>

            {/* Content Side */}
            <div>
              <h2 className="mb-6 text-neutral-900">Our Services</h2>
              <p className="mb-8 text-neutral-600">
                Whether you're looking for a unique leather piece or want to restore a beloved item, our skilled craftsmen are here to help.
              </p>

              <div className="space-y-8">
                {services.map((service, index) => {
                  const Icon = service.icon;
                  return (
                    <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-red-50 rounded-lg">
                          <Icon className="h-6 w-6 text-red-600" />
                        </div>
                        <h3 className="text-neutral-900">{service.title}</h3>
                      </div>
                      <ul className="space-y-3">
                        {service.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start gap-3">
                            <CheckCircle2 className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                            <span className="text-neutral-600">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8">
                <Button size="lg">Get Started</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
