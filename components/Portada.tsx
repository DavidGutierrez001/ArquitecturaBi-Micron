import Image from "next/image"

export default function Portada() {
  return (
    <div className="fixed inset-0 -z-10 flex h-svh flex-col items-center justify-center overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[url('/bg_chips_light.svg')] bg-cover bg-center select-none dark:bg-[url('/bg_chips_dark.svg')]"
      />
      <div className="grid grid-rows-3 place-items-center">
        <h1 className="bg-linear-to-tr from-[#1e1e1e] to-blue-400 bg-clip-text text-center font-bebas text-[clamp(4rem,7vw,7rem)] leading-[0.80] font-semibold text-transparent dark:from-white dark:to-zinc-700">
          Prototipo <br /> Arquitectura BI
        </h1>
        <Image
          src="/micron_logo.svg"
          alt="logo de micron"
          className="pointer-events-none w-[clamp(14rem,20vw,20rem)] select-none dark:brightness-0 dark:invert"
          width={200}
          height={200}
        />
        <p className="max-w-xl text-center leading-relaxed font-light px-5">
          La industria de semiconductores de memoria se caracteriza por una
          elevada intensidad de capital, ciclos de oferta y demanda, y una
          fuerte sensibilidad de los precios de venta a la capacidad instalada y
          al inventario disponible.
        </p>
      </div>
    </div>
  )
}
