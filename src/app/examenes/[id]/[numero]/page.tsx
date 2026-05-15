
'use client';
import { Check, EyeIcon, EyeClosedIcon, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { MarkdownViewer } from "@/components/shared/MarkdownViewer";
import { createClient } from "../../../../../lib/supabase/client";
import { useParams } from "next/dist/client/components/navigation";
import Image from "next/image";


export default function Page() {
  const [showSolution, setShowSolution] = useState(true);
  const [hecho, setHecho] = useState(false);
  const [exercise, setExercise] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const { id, numero } = useParams();

  useEffect(() => {
    async function fetchExercise() {
      const supabase = createClient();

      const { data, error } = await supabase
        .from('ejercicio')
        .select("*, ejercicio_completado(*)")
        .eq('id_examen', id)
        .eq('numero', numero)
        .single();

      if (error) setError(error.message);
      else setExercise(data);
      console.log(error);
    }

    if (id) fetchExercise();
  }, [id, numero]);

    if (error) return <p>Error al cargar ejercicio</p>;    
  

  return (
    <article className="m-3 sm:m-10 flex flex-col p-5 gap-3 border border-slate-800 rounded-xl bg-card">
      <section className="min-w-full flex flex-col gap-2 items-start justify-start">
        <header>
          <Link href={`/examenes/${id}`}>
            <p className="text-gray-500 font-semibold no-underline hover:underline">
              {exercise?.fecha} {exercise?.categoria} {exercise?.mes} {numero ? `Ejercicio: ${numero}` : null}
            </p>
          </Link>
        </header>
        <MarkdownViewer content={exercise?.consigna} />
        {exercise?.img && (
          <a href={exercise.img} target="_blank" className="relative w-full min-h-45 rounded-lg ">
            <Image src={exercise.img} alt={exercise.consigna} fill className="object-contain rounded-lg" />
          </a>
        )}

        <div className="w-full flex items-center justify-between mt-5">
          <div className="text-end font-semibold text-text2">
            <MarkdownViewer content={`RTA: ${exercise?.respuesta}`} />
          </div>

          <label className="flex items-center gap-1 cursor-pointer group" htmlFor="check-2">
            <div className="relative flex items-center justify-center">
              <input
                onChange={() => setHecho(!hecho)}
                checked={hecho} 
                type="checkbox"
                id="check-2"
                className={`peer h-4 w-4 cursor-pointer appearance-none rounded-full border-2 
                  ${hecho ? "bg-primary border-primary" : "bg-transparent border-gray-500"} 
                  transition-all duration-300`}
              />
                    
              {hecho && (
                <span className="absolute pointer-events-none text-card">
                  <Check size={14} strokeWidth={3} />
                </span>
              )}
            </div>

            <span className={`text-sm font-medium transition-colors duration-300 
              ${hecho ? "text-primary" : "text-gray-500"}`}>
              {hecho ? "Completado" : "Incompleto"}
            </span>
          </label>
        </div>

        <footer className="min-w-full flex justify-between mt-6 ">
          
          {/* <div className="flex gap-4 text-gray-500 font-medium">
            <div className="flex items-center gap-1  ">
              

            {solucion && (
              <a href="#solution" title="Ver Solución" onClick={() => setShowSolution(!showSolution)} className="grid place-content-center">
                {showSolution ? <EyeIcon size={18} /> : <EyeClosedIcon size={20} />}
              </a>
            )}
          </div> */}
        </footer>

    </section>
    </article>
  );
}