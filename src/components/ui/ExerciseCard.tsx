import Link from "next/link";
import { Check } from "lucide-react";
import { MarkdownViewer } from "@/components/shared/MarkdownViewer";
import Image from "next/image";

interface ExamenRelacionado {
  fecha?: number | string | null;
  mes?: string | null;
  tema?: number | string | null;
  descripcion?: string | null;
  examen_categoria?: {
    categoria?: string | null;
    color?: string | null;
  } | null;
}

interface ExerciseCardProps {
  id_ejercicio: string;
  id_examen: string;
  tema?: string | number | null;
  fecha?: string | number | null;
  mes?: string | null;
  examen?: ExamenRelacionado | null;
  consigna: string;
  numero: string;
  img?: string | null;
  categorias?: { tema: { id_tema: number; nombre: string } }[];
  hecho?: boolean;
}

export function ExerciseCard({ id_ejercicio, id_examen, tema, fecha, mes, examen, consigna, numero, img, categorias = [], hecho }: ExerciseCardProps) {
  const fechaExamen = fecha ?? examen?.fecha;
  const mesExamen = mes ?? examen?.mes;
  const temaExamen = tema ?? examen?.tema;
  const tituloExamen = examen?.examen_categoria?.categoria ?? examen?.descripcion;

  return (
    <Link href={`/examenes/${id_examen}/${numero}`}>
      <article className="w-full h-28 sm:h-32 flex justify-between p-3 gap-3 bg-card rounded-lg cursor-pointer hover:bg-hover transition duration-300 ease-in-out">
      
        {img && (
          <div className="relative rounded-lg w-30 bg-white">
            <Image
              src={img}
              alt={`Imagen del ejercicio ${id_ejercicio}`}
              fill
              className="object-contain rounded-lg"
            />
          </div>
        )}


        <section className="w-full flex flex-col gap-1 items-start justify-start">
          <header className="flex items-center gap-2">
            {hecho && (
              <span className="bg-primary text-background rounded-full grid place-content-center h-4 w-4">
                <Check size={14} strokeWidth={3} />
              </span>
            )}
            <p className="text-gray-500 text-sm font-semibold">
              {tituloExamen} {mesExamen} {fechaExamen} {temaExamen ? `| Tema ${temaExamen}` : null}
            </p>
          </header>
          <h1 className="max-h-16 sm:max-h-12 max-w-full text-sm sm:text-base text-text1 text-start text-ellipsis overflow-hidden">
            <MarkdownViewer content={consigna} />
          </h1>
          <div className="flex gap-3 mt-auto">
            {categorias.length > 0
              ? categorias.map((c) => (
                  <div key={c.tema.id_tema} className={` font-medium text-text2 text-xs`}>
                    {c.tema.nombre}
                  </div>
                ))
              : null}
          </div>
        </section>
      </article>
    </Link>
  );
}