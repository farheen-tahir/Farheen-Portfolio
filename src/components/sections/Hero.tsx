import Image from "next/image";
import HeroBanner from "@/public/images/hero/hero.svg";
export default function Hero() {
  return (
    <section
      //   className="flex flex-col md:flex-col-reverse gap-10 items-center py-20"
      className="max-w-6xl px-4 mx-auto grid md:grid-cols-2 gap-10 items-center py-20"
    >
      {/* Left Text */}
      <div className="space-y-4">
        <h1 className="text-4xl md:text-5xl font-semibold leading-tight">
          Hello I’m <span className="font-bold">Farheen Tahir.</span>
          <br />
          <span className="font-bold">Frontend Developer</span>
          <br />
          Based In <span className="font-bold">Pakistan.</span>
        </h1>

        <p className="text-gray-600 max-w-md">
          I'm Sagar Shah Lorem Ipsum is simply dummy text of the printing and
          typesetting industry...
        </p>

        {/* Social Icons */}
        <div className="flex gap-4 pt-4">
          <button className="border p-3 rounded-lg">F</button>
          <button className="border p-3 rounded-lg">G</button>
          <button className="border p-3 rounded-lg">T</button>
          <button className="border p-3 rounded-lg">In</button>
        </div>
      </div>

      {/* Right Illustration */}
      <div className="flex justify-center">
        <Image src={HeroBanner} alt="hero" width={550} height={550} />
      </div>
    </section>
  );
}
