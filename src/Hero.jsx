import HeroImg from "../src/assets/Jaegwad/Flyer.jpg"
import { Button } from "./components/libs/Button";


export default function Hero() {
  return (
    <section className="bg-[#E9DDCF] min-h-screen flex items-center clip-slant">
      <div className="container mx-auto px-4 md:px-24 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Left Content */}
        <div className="space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold text-[#6C541E] leading-tight">
            Welcome <br /> to Jaegwad
          </h1>
          <p className="text-lg text-gray-800 max-w-lg">
            Discover the finest selection of leather goods at Jaegwad.
            From stylish bags to elegant shoes and timeless belts,
            we have everything to complement your personal style.
            Explore our collection and find the perfect leather pieces for you.
          </p>
          <Button text={"Explore Our Collection"} />
        </div>

        {/* Right Image */}
        <div className="flex justify-center md:justify-end">
          <img
            src={HeroImg}
            alt="Luxury Apartments"
            className="rounded-lg shadow-lg w-full max-w-lg"
          />
        </div>
      </div>
    </section>
  );
}