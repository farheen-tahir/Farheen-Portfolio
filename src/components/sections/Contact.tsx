import Image from "next/image";
import HeroBanner from "@/public/images/hero/hero.svg";
import { Button } from "../ui/button";
export default function Contact() {
  return (
    <section
      //   className="flex flex-col md:flex-col-reverse gap-10 items-center py-20"
      className="max-w-6xl px-4 mx-auto grid md:grid-cols-2 gap-10 items-center py-20"
    >
      {/* Left Text */}
      <div className="space-y-4 ">
        {/* <h1 className="text-4xl md:text-5xl font-semibold leading-tight">
          Hello I’m <span className="font-bold">Farheen Tahir.</span>
          <br />
          <span className="font-bold">Frontend Developer</span>
          <br />
          Based In <span className="font-bold">Pakistan.</span>
        </h1>

        <p className="text-gray-600 max-w-md">
          I'm Sagar Shah Lorem Ipsum is simply dummy text of the printing and
          typesetting industry...
        </p> */}
        <form action="" className="flex gap-5 flex-col md:w-10/12 w-full">
          <input
            type="text"
            name=""
            id=""
            placeholder="Your name"
            className="border-black border-2 h-12 px-3"
          />
          <input
            type="email"
            name=""
            id=""
            placeholder="Email"
            className="border-black border-2 h-12 px-3"
          />
          <input
            type="text"
            name=""
            id=""
            placeholder="Your websites (if exists)"
            className="border-black border-2 h-12 px-3"
          />
          <textarea
            name=""
            id=""
            cols={30}
            rows={10}
            placeholder="How can I help?*"
            className="border-black border-2 px-3 py-1"
          ></textarea>
          <div className="flex gap-4 pt-2 max-sm:flex-col ">
            <Button className=" px-12 py-6">Get In Touch</Button>
            <button className="border p-3 rounded-lg">F</button>
            <button className="border p-3 rounded-lg">G</button>
            <button className="border p-3 rounded-lg">T</button>
            <button className="border p-3 rounded-lg">In</button>
          </div>
        </form>

        {/* Social Icons */}
      </div>

      {/* Right Illustration */}
      <div className="space-y-4">
        <h1 className="text-4xl md:text-5xl font-semibold leading-tight">
          Let's <span className="font-bold">talk</span> for
          <br />
          <span className="font-bold">Something Special</span>
          <br />
          {/* Based In <span className="font-bold">Pakistan.</span> */}
        </h1>

        <p className="text-gray-600 max-w-md">
          I seek to push the limits of creativity to create
          high-engaging,user-friendly and memorable interactive experiences.
        </p>
        <div>
          <p className="text-2xl mt-2 ">farheentahir200@gmail.com</p>
          <p className="text-2xl ">+92 3368994033</p>
        </div>
      </div>
    </section>
  );
}
