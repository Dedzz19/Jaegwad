import { ShoppingBag, Footprints, Minus } from "lucide-react";

import  {ImageWithFallback}  from "../ui/ImageWithFallback";

const products = [
  {
    title: "Premium Shoes",
    description: "Handcrafted footwear combining traditional techniques with modern design",
    image: "https://images.unsplash.com/photo-1760616172899-0681b97a2de3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBsZWF0aGVyJTIwc2hvZXN8ZW58MXx8fHwxNzYxNTcyNzI2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    icon: Footprints,
  },
  {
    title: "Luxury Bags",
    description: "Elegant leather bags designed for style and durability",
    image: "https://images.unsplash.com/photo-1760624294469-550753ec203a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZWF0aGVyJTIwYmFncyUyMGhhbmRiYWdzfGVufDF8fHx8MTc2MTY1NzgxOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    icon: ShoppingBag,
  },
  {
    title: "Fine Belts",
    description: "Classic belts crafted from the finest leather for lasting sophistication",
    image: "https://images.unsplash.com/photo-1664285612706-b32633c95820?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZWF0aGVyJTIwYmVsdCUyMGFjY2Vzc29yaWVzfGVufDF8fHx8MTc2MTU1MDk3MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    icon: Minus,
  },
];

export function ProductShowcase() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="mb-4 text-neutral-900">Our Collection</h2>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            Discover our curated selection of premium leather goods, each piece crafted with attention to detail and quality.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {products.map((product, index) => {
            const Icon = product.icon;
            return (
              <div
                key={index}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-lg mb-6 aspect-square">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                    <span className="text-white">View Collection</span>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-neutral-100 rounded-lg mt-1">
                    <Icon className="h-5 w-5 text-neutral-900" />
                  </div>
                  <div>
                    <h3 className="mb-2 text-neutral-900">{product.title}</h3>
                    <p className="text-neutral-600">{product.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
