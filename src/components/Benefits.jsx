import { ITruck, ICard, IBolt, IGift } from "./icons.js"

const BENEFICIOS = [
  { Icono: ITruck, titulo: "Envío GRATIS", texto: "A domicilio sin costo adicional." },
  { Icono: ICard, titulo: "Pago contra entrega", texto: "Paga cuando recibas tu ancheta." },
  { Icono: IBolt, titulo: "Entrega rápida", texto: "Despachamos el mismo día." },
  { Icono: IGift, titulo: "Listas para regalar", texto: "Presentación navideña incluida." },
]

export default function Benefits() {
  return (
    <section className="relative z-10 -mt-8 px-4">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 rounded-2xl bg-white p-5 shadow-xl md:grid-cols-4">
        {BENEFICIOS.map(({ Icono, titulo, texto }) => (
          <div key={titulo} className="flex flex-col items-center text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-navidad-verde/10 text-2xl text-navidad-verde">
              <Icono />
            </span>
            <h3 className="mt-2 font-semibold text-navidad-verde">{titulo}</h3>
            <p className="mt-1 text-xs text-gray-500">{texto}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
