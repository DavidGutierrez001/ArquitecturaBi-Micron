"use client"
import "lenis/dist/lenis.css"
import { Toaster } from "@/components/ui/toast"
import {
  Database,
  User,
  Calendar,
  Cloud,
  Clock,
  DatabaseZap,
  ShieldCheck,
  Calculator,
  Boxes,
  Layers,
  LayoutDashboard,
  Star,
  BarChart3,
  Search,
  Factory,
  TriangleAlert,
  SlidersHorizontal,
  SquareArrowUpRightExit,
  ArrowRight,
  Sun,
  Moon,
} from "lucide-react"
import Lenis from "lenis"
import { Separator } from "@/components/ui/separator"
import Image from "next/image"
import Portada from "@/components/Portada"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { toast } from "@/components/ui/toast"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { useTheme } from "next-themes"
export default function Page() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
    })

    return () => {
      lenis.destroy()
    }
  }, [])

  useEffect(() => {
    const t = setTimeout(() => {
      toast.add({
        title: "Inteligencia de Negocios y Minería de Datos",
        timeout: 5000,
        description: (
          <>
            <strong className="text-xl font-semibold tracking-tighter text-white">
              Actividad Entregable | Unidad 3
            </strong>
            <br />
            <br />
            Presentado por: <br /> <strong>Jose David Nuñez Gutierrez</strong>
          </>
        ),
      })
    }, 2)
    return () => clearTimeout(t)
  }, [])

  const columnas = [
    {
      id: "fuentes",
      paso: "1",
      containerId: undefined,
      title: "Fuentes de datos",
      tools: "SAP S/4HANA · Salesforce · MES/SCM · Market APIs",
      gradient: "to-green-300/30",
      border: "border-green-500/20",
      shadow: "shadow-green-500/20",
      iconBg: "bg-green-300/50",
      items: [
        {
          icon: <Database />,
          title: "ERP · SAP S/4HANA",
          description:
            "Órdenes, facturación, costo estándar, inventario por estado y libro mayor. CDC cada hora · cierre mensual.",
          footer: "ÓRDENES · COGS · SOCK",
        },
        {
          icon: <User />,
          title: "CRM · Salesforce",
          description:
            "Pipeline, design wins, forecast del cliente, cancelaciones y push-outs. API cada 4h · evento casi real.",
          footer: "BOOKINGS · RIESGO COMERCIAL",
        },
        {
          icon: <Calendar />,
          title: "MES / SCM · historiador + APS",
          description:
            "Wafer starts, WIP, yield, cycle time,capacidad por fab, nodo y herramienta. Eventos cada 15 min · snapshot diario.",
          footer: "YIELD · CAPACIDAD · CICLO",
        },
        {
          icon: <Cloud />,
          title: "Mercado externo",
          description:
            "WSTS/SIA, precio spot DRAM/NAND, capex hyperscaler, FX y canal. Archivos/API semanal · serie mensual.",
          footer: "BOOKINGS · RIESGO COMERCIAL",
        },
      ],
    },
    {
      id: "etl",
      paso: "2",
      title: "Procesos ETL",
      tools:
        "Airflow 2.9 · Python 3.12 · S3/Parquet · dbt · Great Expectations",
      containerId: "IntegracionETL",
      gradient: "to-yellow-300/20",
      iconBg: "bg-yellow-300/50",
      border: "border-yellow-700/20",
      shadow: "shadow-yellow-500/20",
      items: [
        {
          icon: <DatabaseZap />,
          title: "Extracción",
          description: "CDC ERP · API CRM · MES/SCM\nAirflow 2.9 · Python 3.12",
          footer: "ORQUESTACIÓN",
        },
        {
          icon: <Clock />,
          title: "Landing inmutable",
          description:
            "Parquet/S3 · esquema landing\nhash, marca de agua, metadatos",
          footer: "RAW / AUDITABLE",
        },
        {
          icon: <ShieldCheck />,
          title: "Calidad y estandarización",
          description:
            "dbt tests · Great Expectations\nSKU dorado · UoM · FX · fiscal",
          footer: "6 CONTROLES DE CALIDAD",
        },
        {
          icon: <Calculator />,
          title: "Obleas equivalentes",
          description:
            "bits ÷ (bits/oblea × yield)\nconciliación demanda–capacidad",
          footer: "REGLA DE NEGOCIO",
        },
        {
          icon: <Boxes />,
          title: "Carga dimensional",
          description:
            "SCD2 · hechos insert-only\ndbt Core 1.8 · PostgreSQL 16",
          footer: "DW / DATA MART",
        },
      ],
    },
    {
      id: "almacenamiento",
      title: "Almacenar",
      tools: "PostgreSQL 16 · dbt Core 1.8",
      paso: "3",
      containerId: undefined,
      gradient: "to-blue-300/30",
      iconBg: "bg-blue-300/50",
      border: "border-blue-500/20",
      shadow: "shadow-blue-500/20",
      before: <Estrella />,
      items: [
        {
          icon: <Layers />,
          title: "Staging normalizado",
          description:
            "stg_erp · stg_crm · stg_mes · stg_market\ntipado, deduplicación y cuarentena",
          footer: "TRAZABILIDAD Y LINAJE",
        },
        {
          icon: <LayoutDashboard />,
          title: "Data Mart S&OP + capa semántica",
          description:
            "dm_sop: una vista de negocio por reunión\nDefiniciones certificadas de KPI · RLS por región y segmento · dataset de Power BI · linaje dbt\nRegla de oro: los flujos se suman; los saldos se cierran; los escenarios no se suman.",
          footer: "UNA SOLA DEFINICIÓN DE DEMANDA",
        },
      ],
    },
    {
      id: "presentacion",
      title: "Visualización",
      tools: "Power BI · Microsoft Teams",
      paso: "4",
      containerId: undefined,
      gradient: "to-purple-300/30",
      iconBg: "bg-purple-300/50",
      border: "border-purple-700/20",
      shadow: "shadow-purple-500/20",
      items: [
        {
          icon: <BarChart3 />,
          title: "S&OP ejecutivo",
          description:
            "Gap demanda–suministro en obleas, margen, caja y escenarios.",
          tags: ["GAP", "MARGEN", "CASH"],
        },
        {
          icon: <Search />,
          title: "Demanda",
          description:
            "Forecast accuracy, bias, book-to-bill, cancelaciones y pipeline.",
          tags: ["FA", "BIAS", "B2B"],
        },
        {
          icon: <Factory />,
          title: "Suministro",
          description:
            "Utilización por fab/nodo, yield, cycle time, asignación HBM.",
          tags: ["UTIL", "YIELD", "CT"],
        },
        {
          icon: <TriangleAlert />,
          title: "Inventario y riesgo",
          description:
            "DIO, aging, exceso por nodo, exposición a valor neto realizable.",
          tags: ["DIO", "AGING", "NRV"],
        },
        {
          icon: <SlidersHorizontal />,
          title: "What-if + alertas",
          description:
            "Recortes de producción, mezcla HBM, precio y yield · alertas a Teams.",
          tags: ["SIM", "ALERT"],
        },
      ],
    },
  ]

  const { resolvedTheme, setTheme } = useTheme()

  return (
    <>
      <Toaster />
      <Portada />
      <header className="fixed top-5 right-5 z-50 flex gap-2">
        <Button
          variant="outline"
          size="icon"
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        >
          <Sun className="hidden size-4 dark:block" />
          <Moon className="size-4 dark:hidden" />
        </Button>
        <Button
          className="backdrop-blur-sm"
          variant="outline"
          nativeButton={false}
          render={
            <a
              href="https://cuatrimestral.aulasuniminuto.edu.co/mod/assign/view.php?id=414784"
              target="_blank"
            />
          }
        >
          Recibir calificación
          <SquareArrowUpRightExit className="size-4" />
        </Button>
      </header>
      <div className="relative mt-[100svh] flex flex-col gap-20 overflow-hidden bg-background pb-50 *:mx-5">
        <section
          id="fuenteDatos"
          className={`grid min-h-screen scale-100 grid-cols-1 gap-x-10 gap-y-5 p-5 transition-transform duration-300 perspective-normal *:rounded *:p-5 md:grid-cols-2 xl:grid-cols-4 2xl:scale-90 2xl:gap-x-15`}
        >
          {columnas.map((col, index) => (
            <div
              key={index}
              className={`relative rotate-x-0 border shadow-2xl ${col.border} ${col.shadow} relative bg-background transition-transform duration-300 *:gap-5 hover:scale-105 hover:rotate-x-0 lg:rotate-x-5`}
            >
              {index < columnas.length - 1 && (
                <span className="absolute top-1/2 -right-10 z-10 hidden -translate-y-1/2 place-items-center xl:grid 2xl:size-8">
                  <ArrowRight className="size-10 stroke-1" />
                </span>
              )}
              <div className="flex py-5">
                <div className="flex flex-col text-center leading-none">
                  <span className="font-light text-accent-foreground">
                    Paso #
                  </span>
                  <span className="bg-linear-to-r from-foreground/50 to-zinc-700 bg-clip-text text-[clamp(4rem,5vw,5rem)] font-extrabold tracking-tighter text-transparent dark:to-zinc-500/50">
                    0{col.paso}
                  </span>
                </div>
                <Separator orientation="vertical" />
                <div className="flex flex-col justify-center">
                  <div className="text-[clamp(1.5rem,2vw,2rem)] leading-none font-bold tracking-tighter text-foreground/85">
                    {col.title}
                  </div>
                  <p className="mt-2 text-sm leading-none font-light tracking-wide text-muted-foreground/80">
                    {col.tools}
                  </p>
                </div>
              </div>
              <div id={col.containerId} className="flex flex-col">
                {col.before}
                {col.items.map((item, index) => (
                  <div
                    key={index}
                    className={`flex flex-col gap-3 rounded bg-linear-to-r from-background p-5 ${col.gradient} relative pb-15`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`${col.iconBg} rounded-md p-2 *:size-5 *:stroke-[1.5]`}
                      >
                        {item.icon}
                      </span>
                      <h3 className="font-semibold tracking-wide">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-sm font-light">{item.description}</p>
                    <footer className="absolute bottom-0 left-0 flex h-10 w-full items-center rounded-b-md bg-white/5 text-xs font-medium">
                      {"tags" in item && item.tags ? (
                        <span className="ms-5 flex gap-3">
                          {item.tags.map((tag, i) => (
                            <span
                              key={i}
                              className="rounded-xl border px-3 py-1 font-light"
                            >
                              {tag}
                            </span>
                          ))}
                        </span>
                      ) : (
                        <span className="ms-5">
                          {"footer" in item ? item.footer : null}
                        </span>
                      )}
                    </footer>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
      </div>
    </>
  )
}

export function Estrella() {
  const [dialogOpen, setDialogOpen] = useState(false)

  return (
    <div className="relative flex flex-col gap-3 rounded bg-linear-to-r from-background to-blue-300/30 p-5">
      <div className="flex items-center gap-3">
        <span className="rounded-md bg-blue-300/50 p-2 *:size-5 *:stroke-[1.5]">
          <Star />
        </span>
        <h3 className="font-semibold tracking-wide">
          Núcleo Dimensional - Esquema Estrella
        </h3>
      </div>
      <p className="text-sm font-light">
        3 tablas de hechos · 7 dimensiones conformadas · grano mensual
      </p>
      <div className="flex flex-col items-center justify-center">
        <Image
          src="/estrella.svg"
          alt="Modelo estrella"
          width={300}
          height={200}
          className="cursor-pointer object-cover transition-transform duration-300 hover:scale-105"
          onClick={() => {
            setDialogOpen(true)
          }}
        />
      </div>
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="min-w-fit bg-background/40 backdrop-blur-md">
          <Image
            src="/estrella.svg"
            alt="Modelo estrella"
            width={200}
            height={200}
            className="min-w-[50vw]"
          />
        </DialogContent>
      </Dialog>
    </div>
  )
}

export function Notificacion() {
  return <></>
}
