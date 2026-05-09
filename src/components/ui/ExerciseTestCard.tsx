'use client';
import { Check } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/dist/client/components/navigation";
import { MarkdownViewer } from '../shared/MarkdownViewer';

interface ExerciseTestCardProps {
  id_ejercicio: number;
  numero: number;
  consigna: string;
  hecho: boolean;
}

export default function ExerciseTestCard({ id_ejercicio, numero, consigna, hecho }: ExerciseTestCardProps) {
  
  const pathname = usePathname();
  
  return (
    <Link href={`${pathname}/${id_ejercicio}`}>
      <article className="flex flex-wrap md:flex-nowrap items-center gap-2 min-h-16 overflow-hidden border-t border-border1 py-3 px-3 cursor-pointer hover:bg-hover transition duration-300 ease-in-out">
        <span className="flex gap-1 items-center">
          {hecho && (
            <span className="bg-primary text-background rounded-full grid place-content-center h-3 w-3">
              <Check size={10} strokeWidth={3} />
            </span>
          )}
          <span className="text-sm font-medium text-text1 text-nowrap">Ejercicio {numero} </span>
        </span>
        
        <div className="text-gray-500 text-sm overflow-hidden text-ellipsis h-full w-full"><MarkdownViewer content={consigna} /></div>
      </article>
    </Link>
  );
}