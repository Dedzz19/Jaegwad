import { Button } from "./components/libs/Buttons";

export default function Craftsmanship() {
  return (
    <section className=" py-16 px-6 md:px-12 lg:px-20">
      <div className="relative grid grid-cols-1 lg:grid-cols-[1fr_1.2fr_0.9fr] gap-12 items-start max-w-7xl mx-auto">
        
        {/* Left side title */}
        <div className="text-center lg:text-left">
          <h2 className="text-[#7A5C26] font-serif text-3xl sm:text-4xl lg:text-5xl leading-tight">
            Our Leather <br className="hidden sm:block" /> Craftsmanship
          </h2>
        </div>

        {/* Text content */}
        <div className="text-center lg:text-left">
          <p className="text-[#3D3D3D] text-sm sm:text-base leading-relaxed font-sans mb-6 max-w-lg mx-auto lg:mx-0">
            At Jaegwad, we are dedicated to the art of leather craftsmanship. 
            Our team of skilled artisans combines traditional techniques with 
            modern innovation to create high-quality leather goods. With a focus 
            on quality and attention to detail, we strive to exceed expectations 
            and deliver timeless pieces that reflect elegance and sophistication.
          </p>
        <Button text="Contact Us" />
        </div>

        {/* Image */}
        <div className="flex justify-center lg:justify-end mt-10 lg:mt-0">
          <img
            src="/images/leather-room.jpg"
            alt="Leather craftsmanship interior"
            className="rounded-lg w-full max-w-xs sm:max-w-sm md:max-w-md object-cover shadow-md"
          />
        </div>
      </div>
    </section>
  );
}
