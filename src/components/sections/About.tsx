import Image from "next/image";
import AboutPic from "@/public/images/about/about.png";
export default function About() {
  return (
    <section className="max-w-6xl px-4 mx-auto grid md:grid-cols-2 gap-10 items-center py-20">
      {/* Left Text */}
      <div className="flex justify-center">
        <Image src={AboutPic} alt="about" width={500} height={500} />
      </div>

      {/* Right Illustration */}
      <div className="space-y-4">
        <h2 className="text-4xl md:text-5xl font-semibold leading-tight">
          About <span className="font-bold">Me</span>
          <br />
          {/* <span className="font-bold">Frontend Developer</span>
          <br />
          Based In <span className="font-bold">Pakistan.</span> */}
        </h2>

        <p className="text-gray-600 max-w-md">
          I'm a passionate, self-proclaimed designer who specializes in full
          stack development (React.js & Node.js). I am very enthusiastic about
          bringing the technical and visual aspects of digital products to life.
          User experience, pixel perfect design, and writing clear, readable,
          highly performant code matters to me. <br /> <br />I began my journey
          as a web developer in 2015, and since then, I've continued to grow and
          evolve as a developer, taking on new challenges and learning the
          latest technologies along the way. Now, in my early thirties, 7 years
          after starting my web development journey, I'm building cutting-edge
          web applications using modern technologies such as Next.js,
          TypeScript, Nestjs, Tailwindcss, Supabase and much more. <br />
          <br /> When I'm not in full-on developer mode, you can find me
          hovering around on twitter or on indie hacker, witnessing the journey
          of early startups or enjoying some free time. You can follow me on
          Twitter where I share tech-related bites and build in public, or you
          can follow me on GitHub.
        </p>
      </div>
    </section>
  );
}
