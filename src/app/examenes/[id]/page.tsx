'use client';
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { createClient } from "../../../../lib/supabase/client";
import { FileTextIcon } from "lucide-react";
import ExerciseTestCard from "@/components/ui/ExerciseTestCard";

export default function Page() {
  const { id } = useParams();
  const [test, setTest] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchTest() {
      const supabase = createClient();

      const { data, error } = await supabase
        .from('examen')
        .select("*, examen_categoria(*), ejercicio(*, ejercicio_completado(*))")
        .eq('id_examen', id)
        .single();

      if (error) setError(error.message);
      else setTest(data);

      setLoading(false);
    }

    if (id) fetchTest();
  }, [id]);

  if (loading) return <p>Cargando examen...</p>;
  if (error) return <p>Error al cargar examen</p>;
  if (!test) return null;

  return (
    <div className="min-h-[90vh] grid bg-linear-to-t from-background3 to-background">
      <article className="m-3 sm:m-10 flex flex-col py-3 px-5 gap-1 bg-card rounded-xl border border-slate-800">
        <header className="pb-6 pt-6">
          <h1 className="max-w-full text-3xl text-start font-bold text-text1">
            {test.examen_categoria.categoria} {test.mes} {test.fecha}
          </h1>
          <p className="text-gray-500 font-semibold">
            {test.descripcion} {test.tema && `| Tema: ${test.tema}`}
          </p>
        </header>

        <section className="flex flex-col">
          <div className="pb-2 flex justify-between items-center text-text2 font-semibold">
            <h3>Ejercicios:</h3>
            {test.archivo ? (
              <a href={test.archivo} target="_blank" title="Ver PDF" className="flex gap-1 items-center">
                <FileTextIcon size={18} />
                PDF
              </a>
            ) : null}
          </div>
          {test.ejercicio.map((ex: any) => (
            <ExerciseTestCard
              key={ex.id_ejercicio}
              {...ex}
            />
          ))}
        </section>
      </article>
    </div>
  );
}