import Link from "next/link";
import Image from "next/image";
import { arrayNews } from "@/data/News";
import Sidebar from "@/componen/sidebar";

export default function IsiBerita() {
  return (
    <Sidebar title="News">
      <div className="container flex justify-center">
        <div className="flex flex-wrap p-5 gap-5 ">
          {arrayNews.map((berita) => (
            <div
              key={berita.id}
              className="bg-[url('/img/Trinity_college_library_HD.jpeg')]  hover:scale-[1.01] transition-transform duration-300 flex w-[480px] min-h-[300px]  bg-cover bg-no-repeat bg-center"
            >
              <Link href={"/News/" + berita.id}>
                <div className=" text-[#f3f3f3] p-4 flex flex-col gap-y-30 ">
                  {" "}
                  <div className="flex items-center ">
                    <h3 className="text-sm">{berita.author} |</h3>
                    <h3 className="text-[#c2b6b6]"> 1 hour ago</h3>
                  </div>
                  <div className="flex flex-col gap-y-5 w-72  ">
                    <h1 className="text-4xl">{berita.name}</h1>

                    <div className="flex">
                      <h3 className="text-yellow-400 font-semibold">
                        Culture & Art |
                      </h3>
                      <h3 className="text-[#c2b6b6]"> 1 hour ago</h3>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </Sidebar>
  );
}

{
  /* <div className="container bg-[url('/img/Trinity_college_library_HD.jpeg')]  hover:scale-[1.01] transition-transform duration-300 flex w-full  bg-cover bg-no-repeat bg-center ">
            <div className=" text-[#f3f3f3] p-4 flex flex-col justify-between  ">
              {" "}
              <div className="flex items-center ">
                <h3 className="text-sm">Sebastian |</h3>
                <h3 className="text-[#c2b6b6]"> 1 hour ago</h3>
              </div>
              <div className="flex flex-col gap-y-5 w-4/6  ">
                <h1 className="text-6xl">Biggest Library in the world</h1>

                <div className="flex">
                  <h3 className="text-yellow-400 font-semibold">
                    Culture & Art |
                  </h3>
                  <h3 className="text-[#c2b6b6]"> 1 hour ago</h3>
                </div>
              </div>
            </div>
          </div> */
}
