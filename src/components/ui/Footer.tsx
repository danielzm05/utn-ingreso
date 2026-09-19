import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-background3 min-h-[25vh] border-t border-primary py-5 sm:px-5 px-2 flex gap-7 *:not-first:border-border *:not-first:border-l-2">
      <div className="flex flex-col justify-between max-w-[30%] gap-3">
        <h2 className="text-md font-semibold text-nowrap select-none text-text1">
          <span className="text-primary">ⵥ</span> utn-ingreso.pro
        </h2>
        <p className="text-text2 text-sm">
          Con tu aporte nos ayudas a que el proyecto crezca y <br />
          mejore cada día.
        </p>
      </div>
      <nav className="flex flex-col gap-2 text-sm text-text2 font-semibold px-4 [&>a]:hover:text-primary [&>a]:transition [&>a]:duration-300 [&>a]:ease-in-out">
        <Link href={"/"}>Inicio</Link>
        <Link href={"/ejercicios"}>Ejercicios</Link>
        <Link href={"/examenes"}>Examenes</Link>
        <Link href={"/ayudar"}>Ayúdanos</Link>
      </nav>
      <nav className="flex flex-col gap-2 text-sm text-text2 font-semibold border-l px-4 border-border1">
        <Link href={"/ingresar"}>Ingresar</Link>
        <Link href={"/registrarse"}>Registrarse</Link>
      </nav>
    </footer>
  );
}