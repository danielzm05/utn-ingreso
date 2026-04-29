import { Radical, FileText, ChartColumn, UserIcon, HandHeart } from "lucide-react";
import Link from "next/link";

export function Header() {
  return (
    <header className="py-5 sm:px-5 px-2 flex items-center justify-between max-h-[10vh]">
      <Link href="/" className="outline-none">
        <h1 className="text-lg font-semibold text-nowrap select-none text-text1">
          <span className="text-primary">ⵥ</span> utn-ingreso.pro
        </h1>
      </Link>

      <ul className={`flex gap-5 text-gray-500 font-medium`}>
      <Link href="/ejercicios">
        <li className=" flex items-center gap-1 outline-none">
          <Radical size={18} />
          Ejercicios
        </li>
      </Link>
      <Link href="/examenes">
        <li className="flex items-center gap-1 outline-none">
          <FileText size={18} />
          Examenes
        </li>
      </Link>

      <Link href="/dashboard">
        <li className="flex items-center gap-1 outline-none">
          <ChartColumn size={18} />
          Dashboard
        </li>
      </Link>
      <Link href="/profile">
        <li className="flex items-center gap-1 outline-none">
          <UserIcon size={18} />
          Perfil
        </li>
      </Link>
      <Link href="/ayudar">
        <li className="items-center gap-1 outline-none md:hidden sm:flex xl:flex">
          <HandHeart size={18} />
          Ayúdanos
        </li>
      </Link>
        
    </ul>




      
    </header>
  );
}