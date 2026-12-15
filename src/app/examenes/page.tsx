import { TestCard } from "@/components/ui/TestCard";
import { createClient } from '../../../lib/supabase/server'

export default async function Page() {

  const supabase = await createClient();

   const { data: exams, error } = await supabase
  .from('examen')
  .select("*, examen_categoria (*),ejercicio(*, ejercicio_completado(*))")

  if (error) return <p>Error al cargar examenes</p>

  return (
    <div className="w-full flex flex-col gap-4 p-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {exams?.map((exam) => (
          <TestCard
            key={exam.id_examen}
            nombre={exam.examen_categoria?.categoria ?? "Sin categoría"}
            color={exam.examen_categoria?.color ?? "#39D97C"}
            id={exam.id_examen}
            cantEx={exam.ejercicio?.length ?? 0}
            {...exam}
          />
        ))}
      </div>
    </div>
  )
}