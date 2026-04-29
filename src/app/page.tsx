import { MarkdownViewer } from "@/components/shared/MarkdownViewer";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
          <h1 className="text-center text-4xl sm:text-5xl font-semibold text-text1">
            La herramienta que te ayudará a<br />
            <span className="bg-linear-to-r from-lime-400 via-emerald-500 to-green-600 bg-clip-text text-transparent">ingresar a la UTN</span>
          </h1>
      </main>
    </div>
  );
}
