import { createClient } from '../../../lib/supabase/server'
import { ExerciseCard } from '@/components/ui/ExerciseCard';

export default async function Page() {
  const supabase = await createClient();

  const { data: exercises, error } = await supabase
  .from('ejercicio')
  .select('*')

  console.log(exercises)
  console.log(error)

  if (error) return <p>Error al cargar especialidades</p>

  return (
    <div className="w-full flex flex-col gap-4 p-5">
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {exercises?.map((exercise) => (
        <ExerciseCard key={exercise.id_ejercicio} {...exercise} />
      ))}
      </div>
    </div>
  )
}