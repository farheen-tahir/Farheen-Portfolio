import Image from "next/image";
import { projects } from "@/lib/constants";
import { ArrowUpRight } from "lucide-react";

export default function Projects() {
  return (
    <section className="py-20 bg-black ">
      <div className="max-w-6xl px-4 mx-auto">
        <h2 className="text-3xl font-bold text-center text-white ">
          My <span className="font-semibold">Projects</span>
        </h2>

        <div className="mt-14 flex flex-col gap-24">
          {projects.map((project, index) => {
            const isEven = index % 2 !== 0;

            return (
              <div
                key={project.id}
                className={`
                grid 
                grid-cols-1 
                md:grid-cols-2 
                xl:grid-cols-[1fr_1fr] 
                items-center 
                gap-10
                ${isEven ? "md:[direction:rtl]" : ""}
              `}
              >
                {/* Image (RTL trick flips without breaking alignment) */}
                <div className="overflow-hidden rounded-xl shadow-lg md:[direction:ltr]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={700}
                    height={450}
                    className="w-full h-auto object-cover"
                  />
                </div>

                {/* Text block */}
                <div className="space-y-4 md:[direction:ltr]">
                  <p className="text-3xl font-bold text-white">{project.id}</p>

                  <h3 className="text-xl md:text-2xl font-semibold leading-tight text-white">
                    {project.title}
                  </h3>

                  <p className="text-[#71717A] leading-relaxed max-w-md">
                    {project.description}
                  </p>

                  <a
                    href={project.link}
                    className="inline-block p-2 border rounded-lg w-fit"
                  >
                    <ArrowUpRight size={18} color="white" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
