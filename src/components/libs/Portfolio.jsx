import sandals from "../../assets/Jaegwad/Sandals.jpg";
import loafers from "../../assets/Jaegwad/Blue Shoes.jpg";
import handbag from "../../assets/Jaegwad/Bag.jpg";

const portfolio = [
  {
    image: sandals,
    title: "Gold Embellished Sandals",
  },
  {
    image: loafers,
    title: "Navy Suede Loafers",
  },
  {
    image: handbag,
    title: "Burgundy Leather Handbag",
  },
];

export function Portfolio() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="mb-4 text-neutral-900">Featured Works</h2>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            A glimpse into our craftsmanship. Each piece is meticulously created with premium materials and expert attention to detail.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {portfolio.map((item, index) => (
            <div
              key={index}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-lg mb-4 bg-neutral-100 aspect-square">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h3 className="text-center text-neutral-900">{item.title}</h3>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-neutral-600">
            Want to see more of our work? Follow us on social media for daily updates and new creations.
          </p>
        </div>
      </div>
    </section>
  );
}
