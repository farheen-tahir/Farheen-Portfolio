import { Card } from "@/components/ui/card";
import Image from "next/image";
import { skills } from "@/lib/constants";

export default function Skills() {
  return (
    <section className="max-w-6xl px-4 mx-auto py-10">
      <h2 className="text-3xl font-bold text-center">
        My <span className="font-semibold">Skills</span>
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 mt-10">
        {skills.map((skill, index) => (
          <Card
            key={index}
            className="p-6 flex flex-col items-center gap-4 hover:shadow-xl transition"
          >
            <Image src={skill.icon} width={40} height={40} alt={skill.name} />
            <p className="font-medium">{skill.name}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
