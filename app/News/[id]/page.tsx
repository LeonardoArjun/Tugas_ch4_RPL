import Link from "next/link";
import { arrayNews } from "@/data/News";
import { promises } from "dns";
import Sidebar from "@/componen/sidebar";

type Params = Promise<{
  id: string;
}>;

export default async function DetailNews({ params }: { params: Params }) {
  const { id } = await params;
  const Berita = arrayNews.find((b) => b.id === parseInt(id));
  return (
    <Sidebar title={id}>
      <div className="container min-h-screen flex  ">
        <div className="flex flex-wrap w-full justify-center items-center gap-x-5 ">
          <img
            src={Berita?.gambar}
            alt="gambar"
            className="w-1/2 h-1/2 rounded-md hover:scale-[1.02] shadow-lg/30 transition-transform duration-300 "
          />
          <div className="w-1/3 gap-y-6">
            <h1 className="text-6xl font-bold">{Berita?.name}</h1>
            <p className="text-2xl">{Berita?.deskripsi}</p>
          </div>
        </div>
      </div>
    </Sidebar>
  );
}
