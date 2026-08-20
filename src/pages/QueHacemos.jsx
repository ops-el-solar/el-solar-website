import { Link } from 'react-router-dom'
import PageSEO from '../components/PageSEO'
import SectionHeading from '../components/SectionHeading'

/* El catálogo dejó de ser una lista de servicios y es una escalera: cada escalón resuelve
   un problema distinto y lleva al siguiente. Se enseña así, en orden y con el precio a la
   vista, porque la pregunta que trae a alguien aquí no es «qué servicios tienen» sino
   «cuál me sirve a mí». La frase de arriba de cada tarjeta es la que responde eso.

   Los precios van visibles a propósito: filtran a quien no puede pagarlos antes de gastar
   una llamada, y a quien sí le quitan la fricción de tener que preguntar. */
const ESCALONES = [
  {
    n: '01',
    nombre: 'Taller Tú Grabas',
    para: 'Sabes que el contenido lo tienes que hacer tú y no sabes por dónde empezar.',
    precio: 'desde $1,2 M',
    unidad: 'un día',
    incluye: [
      'Un día con tu equipo, en tu propio espacio',
      'Lo único que hace falta: el celular parado, la luz de frente, que se oiga bien',
      'La técnica de las cinco tomas, practicada hasta que sale natural',
      '4 a 6 piezas grabadas por ustedes ese mismo día, editadas por nosotros',
      'El guion del mes siguiente, para que no se apague al salir',
    ],
  },
  {
    n: '02',
    nombre: 'Motor de Contenidos',
    para: 'Quieres publicar con ritmo y no depender de que alguien saque un rato.',
    precio: 'desde $2,4 M',
    unidad: 'al mes',
    incluye: [
      'Un día de rodaje al mes, con dirección y equipo',
      '6 videos verticales terminados, uno por mensaje del mes',
      '6 piezas gráficas del mismo rodaje, sin volver a grabar',
      'El calendario del mes con el mensaje de cada pieza',
      'Revisión mensual: qué se publicó, qué movió y qué se repite',
    ],
  },
  {
    n: '03',
    nombre: 'Estrategia Creativa',
    para: 'Ya inviertes en anuncios y siempre dices lo mismo.',
    precio: 'desde $2,8 M',
    unidad: 'al mes',
    destacado: true,
    incluye: [
      'El mapa de mensajes del trimestre, del que salen los anuncios y el calendario',
      'Mensajes de video nuevos cada mes: la referencia son cinco',
      'Lote mensual de gráficos en los formatos que la cuenta necesite',
      'Guiones y dirección de grabación para tu equipo',
      'Revisión de qué idea funcionó, cuál se retira y cuál se repite',
    ],
    ojo: 'No incluye llevar los anuncios. Aquí se produce y se lee qué idea vendió; subirlos y gestionarlos es el escalón 4.',
  },
  {
    n: '04',
    nombre: 'Sistema Inteligente de Ventas',
    para: 'Quieres que alguien lleve todo y te diga el número real.',
    precio: 'desde $5,5 M',
    unidad: 'al mes',
    incluye: [
      'Todo lo de Estrategia Creativa',
      'Los anuncios: estructura, presupuestos, escalado y relevo',
      'El número real de ventas, cruzado contra tu tienda y no el del panel',
      'Ajustes de la tienda para que más visitas terminen en compra',
      'Gestión de cuenta, informe mensual y tablero en vivo',
    ],
  },
  {
    n: '05',
    nombre: 'Negocio Digital Montado',
    para: 'Vendes por chat y quieres una tienda que cobre sola.',
    precio: 'desde $5,5 M',
    unidad: 'proyecto',
    incluye: [
      'Tienda desde cero: tema, arquitectura, colecciones y dominio',
      'Fotos de producto hechas con IA, fieles a tu producto real',
      'Precios y márgenes por producto, envíos por zona y pasarela de pago',
      'Fichas escritas para vender, no para describir',
      'Perfiles comerciales configurados',
    ],
  },
]

export default function QueHacemos() {
  return (
    <>
      <PageSEO
        title="Qué hacemos · El Solar"
        description="Cuatro formas de trabajar juntos, según dónde estés hoy. Precios a la vista."
      />

      <section className="py-32">
        <div className="container mx-auto px-6">
          <SectionHeading subtitle="Qué hacemos">Empiezas donde estés</SectionHeading>
          <p className="text-xl text-[var(--text-muted)] leading-relaxed font-light max-w-2xl mt-8">
            No hay un paquete que le sirva a todo el mundo. Hay una escalera: cada escalón
            resuelve un problema distinto y te deja listo para el siguiente. Los precios están
            aquí para que no tengas que preguntarlos por interno.
          </p>
        </div>
      </section>

      <section className="pb-32">
        <div className="container mx-auto px-6 grid gap-6">
          {ESCALONES.map((e) => (
            <article
              key={e.n}
              className={`p-8 md:p-10 border rounded-sm transition-colors duration-300 ${
                e.destacado
                  ? 'border-[var(--button-bg)] bg-[var(--accent-glow)]'
                  : 'border-[var(--border-color)] hover:bg-[var(--accent-glow)]'
              }`}
            >
              <div className="grid md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-1 text-3xl font-bold text-[var(--button-bg)] font-space">
                  {e.n}
                </div>

                <div className="md:col-span-6">
                  <h3 className="text-2xl font-medium text-[var(--text-main)] font-space mb-2">
                    {e.nombre}
                  </h3>
                  <p className="text-[var(--text-muted)] text-base font-light leading-relaxed mb-6">
                    {e.para}
                  </p>
                  <ul className="grid gap-2">
                    {e.incluye.map((i) => (
                      <li key={i} className="flex items-start gap-3 text-[var(--text-muted)] text-sm">
                        <span className="mt-2 w-1 h-1 bg-[var(--button-bg)] rounded-full flex-shrink-0" />
                        <span className="font-light leading-relaxed">{i}</span>
                      </li>
                    ))}
                  </ul>
                  {e.ojo && (
                    <p className="mt-6 text-xs text-[var(--text-muted)] border-l-2 border-[var(--border-color)] pl-4 leading-relaxed">
                      {e.ojo}
                    </p>
                  )}
                </div>

                <div className="md:col-span-5 md:text-right">
                  <div className="text-3xl font-bold text-[var(--button-bg)] font-space tabular-nums">
                    {e.precio}
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)] mt-2">
                    {e.unidad} · COP sin IVA
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="py-24 border-t border-[var(--border-color)]">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-4xl font-bold font-space text-[var(--text-main)] mb-4 tracking-tight">
            ¿No sabes cuál te sirve?
          </h2>
          <p className="text-[var(--text-muted)] font-light max-w-xl mx-auto mb-10 leading-relaxed">
            Esa es justo la conversación de los 20 minutos. Sales con el diagnóstico aunque no
            trabajemos juntos.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="https://diagnostico.elsolaragencia.co"
              className="px-8 py-4 bg-[var(--button-bg)] text-[var(--button-text)] text-[10px] font-bold uppercase tracking-[0.18em] hover:opacity-85 transition-opacity"
            >
              Diagnóstico gratis · 2 minutos
            </a>
            <Link
              to="/contacto"
              className="px-8 py-4 border border-[var(--border-color)] text-[var(--text-main)] text-[10px] font-bold uppercase tracking-[0.18em] hover:bg-[var(--accent-glow)] transition-colors"
            >
              Hablemos
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
