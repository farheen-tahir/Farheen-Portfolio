import { experiences } from "@/lib/constants";
import { Card } from "../ui/card";
import Image from "next/image";

export default function Experience() {
  return (
    <section className="py-20 bg-black ">
      <div className="max-w-6xl px-4 mx-auto">
        <h2 className="text-3xl font-bold text-center text-white ">
          My <span className="font-semibold">Experience</span>
        </h2>
        <div className="mt-14 flex flex-col gap-10">
          {experiences.map((exp, index) => {
            return (
              <Card
                key={index}
                className="bg-black border-[#27272A] text-white px-6 hover:bg-[#27272A]"
                // className="p-6 flex flex-col items-center gap-4 hover:shadow-xl transition"
              >
                <div className=" flex flex-col md:flex-row justify-between  items-center ">
                  <div className="flex gap-x-2 items-center flex-col md:flex-row">
                    <Image
                      src={exp.image}
                      width={40}
                      height={40}
                      alt={"company"}
                      className="rounded-full"
                    />
                    <h4 className="font-medium ">{exp.title}</h4>
                  </div>
                  <p>{exp.year}</p>
                </div>
                <p>{exp.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
