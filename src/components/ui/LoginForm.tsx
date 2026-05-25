
import { Field } from "../shared/FormFields";

export function LoginForm() {
  return (
    <div className="min-w-80 flex flex-col items-center gap-2 rounded-lg bg-card p-6 shadow-md">
      <h1 className="text-lg text-text1 font-semibold ">Inicia Sesión</h1>
      <form className="flex flex-col gap-4 w-full">
      <Field label="Email" name="email" type="email" required />
      <Field label="Contraseña" name="contraseña" type="password" required />
      <button
        type="submit"
        className="font-semibold cursor-pointer self-start rounded-lg bg-primary px-4 py-2 text-sm text-background hover:bg-primary/80 "
      >
        Ingresar
      </button>   
    </form>
    </div>
  );
}