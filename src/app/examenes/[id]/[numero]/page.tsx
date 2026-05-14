
'use client';
import { Check, EyeIcon, EyeClosedIcon, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { MarkdownViewer } from "@/components/shared/MarkdownViewer";
import { createClient } from "../../../../../lib/supabase/client";
import { useParams } from "next/dist/client/components/navigation";


export default function Page() {
  const [showSolution, setShowSolution] = useState(true);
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
    console.log(exercise);
    
  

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
          <a href={exercise.img} target="_blank">
            <img src={exercise.img} alt={exercise.consigna} className="mt-3 border border-slate-800 rounded-xl max-h-80 object-cover" />
          </a>
        )}

    </section>
    </article>
  );
}