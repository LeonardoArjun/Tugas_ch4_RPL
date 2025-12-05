import Image from "next/image";
import Sidebar from "@/componen/sidebar";
import MainNews from "@/public/img/Trinity_college_library_HD.jpeg";

export default function Home() {
  return (
    <Sidebar title="Home">
      <div className="flex flex-wrap w-full h-auto p-5 gap-3">
        {" "}
        <div className=" w-full min-h-96 flex ">
          {" "}
          {/*konten 1 */}
          <div className="container bg-[url('/img/Trinity_college_library_HD.jpeg')]  hover:scale-[1.01] transition-transform duration-300 flex w-full  bg-cover bg-no-repeat bg-center ">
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
          </div>
          {/*konten 1 */}
        </div>
        <div className="w-full flex flex-wrap md:flex-nowrap  gap-3">
          {/* konten2 */}
          <div className="w-1/3 min-h-[300px] ">
            <div className="container hover:scale-[1.01] transition-transform duration-300 flex w-full">
              <img src="/img/Trinity_college_library_HD.jpeg" alt="konten2" />
            </div>
            <div className="py-5">
              <div className=" text-[#2c2c2c] flex flex-col justify-between  ">
                <div className="flex items-center gap-x-1 ">
                  <h3 className="font-medium">Sebastian </h3>
                  <h3 className="text-[#c2b6b6]">| 1 hour ago</h3>
                </div>
                <div className="flex flex-col gap-y-1 w-5/6  ">
                  <h1 className="text-4xl">Biggest Library in the world</h1>

                  <div className="flex items-center gap-x-1">
                    <h3 className="text-yellow-400 font-bold">Culture & Art</h3>
                    <h3 className="text-[#c2b6b6]">| 1 hour ago</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* konten2 */}
          <div className="w-1/3 min-h-[300px] ">
            <div className="container hover:scale-[1.01] transition-transform duration-300 flex w-full">
              <img src="/img/Trinity_college_library_HD.jpeg" alt="konten2" />
            </div>
            <div className="py-5">
              <div className=" text-[#2c2c2c] flex flex-col justify-between  ">
                <div className="flex items-center gap-x-1 ">
                  <h3 className="font-medium">Sebastian </h3>
                  <h3 className="text-[#c2b6b6]">| 1 hour ago</h3>
                </div>
                <div className="flex flex-col gap-y-1 w-5/6  ">
                  <h1 className="text-4xl">Biggest Library in the world</h1>

                  <div className="flex items-center gap-x-1">
                    <h3 className="text-yellow-400 font-bold">Culture & Art</h3>
                    <h3 className="text-[#c2b6b6]">| 1 hour ago</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* konten3 */}
          <div className="w-1/3 min-h-[300px] ">
            <div className="container hover:scale-[1.01] transition-transform duration-300 flex w-full">
              <img src="/img/Trinity_college_library_HD.jpeg" alt="konten2" />
            </div>
            <div className="py-5">
              <div className=" text-[#2c2c2c] flex flex-col justify-between  ">
                <div className="flex items-center gap-x-1 ">
                  <h3 className="font-medium">Sebastian </h3>
                  <h3 className="text-[#c2b6b6]">| 1 hour ago</h3>
                </div>
                <div className="flex flex-col gap-y-1 w-5/6  ">
                  <h1 className="text-4xl">Biggest Library in the world</h1>

                  <div className="flex items-center gap-x-1">
                    <h3 className="text-yellow-400 font-bold">Culture & Art</h3>
                    <h3 className="text-[#c2b6b6]">| 1 hour ago</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* konten4 */}
        </div>
      </div>
    </Sidebar>
  );
}
