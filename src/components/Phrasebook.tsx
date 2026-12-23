import type { Segment } from '../data/phrases'

const lines: { segments: Segment[]; result: string }[] = [
  {
    segments: [{ text: 'Pago' }, { text: '1.200', mark: 'amount' }, { text: 'de aluguel' }, { text: 'todo dia 10', mark: 'amount' }],
    result: 'Vira conta fixa. Todo dia 10 o app lança sozinho.',
  },
  {
    segments: [{ text: 'Comprei um tênis de' }, { text: '600 em 3x', mark: 'amount' }],
    result: 'São três parcelas de R$ 200, uma por mês. Depois da última, para.',
  },
  {
    segments: [{ text: 'Recebi meu salário de' }, { text: '4.500', mark: 'amount' }],
    result: 'Define o salário do mês e atualiza quanto sobrou.',
  },
  {
    segments: [{ text: 'Coloquei' }, { text: '500', mark: 'amount' }, { text: 'na reserva' }],
    result: 'Sai do saldo do mês e entra na reserva de emergência.',
  },
  {
    segments: [{ text: 'Cancelei a' }, { text: 'Netflix', mark: 'place' }],
    result: 'Encontra a assinatura e pergunta antes de cancelar.',
  },
]

const markColor = { amount: 'text-coin', place: 'text-place' }

export function Phrasebook() {
  return (
    <section id="frases" className="bg-night py-20 text-paper sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="max-w-2xl text-3xl leading-tight sm:text-[2.75rem]">Fale do seu jeito</h2>
        <p className="mt-4 max-w-[34rem] text-lg leading-relaxed text-paper/75">
          Não tem comando para decorar. O app separa o <span className="text-coin">valor</span>, o{' '}
          <span className="text-place">lugar</span> e a data, e escolhe a categoria.
        </p>
        <ul className="mt-12 sm:mt-16">
          {lines.map((line) => (
            <li key={line.result} className="grid gap-2 border-t border-white/12 py-6 md:grid-cols-[1.5fr_1fr] md:items-baseline md:gap-10 md:py-7">
              <p className="font-title text-[1.45rem] leading-snug font-semibold sm:text-3xl">
                “
                {line.segments.map((segment, index) => (
                  <span key={segment.text} className={segment.mark && markColor[segment.mark]}>
                    {index > 0 && ' '}
                    {segment.text}
                  </span>
                ))}
                ”
              </p>
              <p className="leading-relaxed text-paper/75">{line.result}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
