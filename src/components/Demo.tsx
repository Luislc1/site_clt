import { Check, Mic, Repeat2, ShoppingCart, CarFront } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { amount, monthLong, monthShort, reais, today } from '../data/format'
import { fullText, type Category, type Phrase } from '../data/phrases'

type Phase = 'home' | 'listening' | 'thinking' | 'review'

type Entry = { id: number; title: string; detail: string; value: number; category: Category }

const WORD_MS = 230
const THINKING_MS = 1000
const AUTOPLAY_MS = 1100

const startingEntries: Entry[] = [
  {
    id: 1,
    title: 'Compras da semana',
    detail: 'Mercado',
    value: -182.3,
    category: { name: 'Mercado', icon: ShoppingCart, tint: '#E1F5EA', color: '#077647' },
  },
  {
    id: 2,
    title: 'Corrida de app',
    detail: 'Transporte',
    value: -24.9,
    category: { name: 'Transporte', icon: CarFront, tint: '#E3EEFE', color: '#0B5FC3' },
  },
]

const startingBalance = 2418.5
const waveBars = Array.from({ length: 29 }, (_, i) => 14 + Math.round(Math.abs(Math.sin(i * 1.7) * Math.sin(i * 0.45)) * 46))

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function Demo({ phrase, run }: { phrase: Phrase; run: number }) {
  const [phase, setPhase] = useState<Phase>('home')
  const [spoken, setSpoken] = useState(0)
  const [entries, setEntries] = useState(startingEntries)
  const [status, setStatus] = useState('')
  const touched = useRef(false)

  const words = phrase.segments.flatMap((segment) =>
    segment.text.split(' ').map((text) => ({ text, mark: segment.mark })),
  )
  const added = entries.filter((entry) => entry.id > 2)
  const balance = startingBalance + added.reduce((sum, entry) => sum + entry.value, 0)

  const listen = () => {
    setSpoken(reducedMotion() ? words.length : 0)
    setPhase('listening')
  }

  const listenByHand = () => {
    touched.current = true
    setStatus('')
    listen()
  }

  useEffect(() => {
    if (run > 0) listenByHand()
  }, [run])

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!touched.current) listen()
    }, AUTOPLAY_MS)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (phase === 'listening') {
      const finished = spoken >= words.length
      const timer = setTimeout(
        () => (finished ? setPhase('thinking') : setSpoken((count) => count + 1)),
        finished ? 700 : WORD_MS,
      )
      return () => clearTimeout(timer)
    }
    if (phase === 'thinking') {
      const timer = setTimeout(() => {
        setPhase('review')
        if (touched.current) setStatus(`Entendi assim: ${phrase.product}, ${reais(phrase.total)}, ${phrase.category.name}.`)
      }, THINKING_MS)
      return () => clearTimeout(timer)
    }
  }, [phase, spoken, words.length, phrase])

  const confirm = () => {
    touched.current = true
    const sign = phrase.type === 'despesa' ? -1 : 1
    const detail = phrase.installments
      ? `${phrase.place}, parcela 1 de ${phrase.installments}`
      : phrase.repeats
        ? `Assinatura, todo dia ${today()}`
        : (phrase.place ?? phrase.category.name)
    setEntries((current) => [
      { id: Math.max(...current.map((entry) => entry.id)) + 1, title: phrase.product, detail, value: sign * phrase.monthly, category: phrase.category },
      ...current,
    ])
    setStatus(`Lançado: ${phrase.product}, ${reais(phrase.monthly)}.`)
    setPhase('home')
  }

  return (
    <section aria-label="Demonstração do app com frases prontas" className="mx-auto w-full max-w-[22.5rem]">
      <div className="rounded-[3rem] bg-ink p-2.5 shadow-[0_2.5rem_4rem_-1.5rem_rgb(74_53_0/0.55)]">
        <div className="relative h-[39rem] overflow-hidden rounded-[2.4rem] bg-paper">
          {phase === 'home' && <Home balance={balance} entries={entries} justAdded={added.length > 0} onMic={listenByHand} />}
          {(phase === 'listening' || phase === 'thinking') && (
            <Listening words={words} spoken={spoken} thinking={phase === 'thinking'} onSend={() => setPhase('thinking')} />
          )}
          {phase === 'review' && <Review phrase={phrase} onRetry={listenByHand} onConfirm={confirm} />}
        </div>
      </div>
      <p role="status" className="sr-only">
        {status}
      </p>
    </section>
  )
}

function Home({ balance, entries, justAdded, onMic }: { balance: number; entries: Entry[]; justAdded: boolean; onMic: () => void }) {
  return (
    <div className="flex h-full flex-col px-4 pt-6">
      <div className="flex items-center gap-3">
        <img src="./simbolo.svg" alt="" width={36} height={36} />
        <p className="font-title text-lg font-bold capitalize">{monthLong()}</p>
      </div>
      <div className="relative mt-4 overflow-hidden rounded-[1.75rem] bg-coin p-5">
        <div aria-hidden className="absolute -top-8 -right-12 size-44 rounded-full border-[1.1rem] border-white/25" />
        <p className="relative text-sm font-medium text-coin-label">Sobrou em {monthLong()}</p>
        <p className="relative mt-1 font-mono text-[1.75rem] font-medium tracking-tight">{reais(balance)}</p>
      </div>
      <p className="mt-6 font-title font-bold">Lançamentos</p>
      <ul className="mt-2 flex-1">
        {entries.slice(0, 4).map((entry, index) => (
          <li
            key={entry.id}
            className={`flex items-center gap-3 rounded-2xl px-2 py-2.5 ${justAdded && index === 0 ? 'bg-white' : ''}`}
          >
            <CategoryTile category={entry.category} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{entry.title}</p>
              <p className="truncate text-xs text-muted">{entry.detail}</p>
            </div>
            <p className={`font-mono text-sm font-medium ${entry.value < 0 ? 'text-expense' : 'text-income'}`}>
              {entry.value < 0 ? '-' : '+'}
              {amount(Math.abs(entry.value))}
            </p>
          </li>
        ))}
      </ul>
      <div className="-mx-4 flex flex-col items-center border-t border-line bg-white pb-4">
        <button
          type="button"
          onClick={onMic}
          aria-label="Falar a frase escolhida"
          className="-mt-8 grid size-17 place-items-center rounded-full bg-coin ring-6 ring-paper transition-transform hover:scale-105"
        >
          <Mic aria-hidden className="size-7" />
        </button>
        <p className="mt-2 text-xs font-medium text-muted">Toque para falar</p>
      </div>
    </div>
  )
}

function CategoryTile({ category }: { category: Category }) {
  const Icon = category.icon
  return (
    <span className="grid size-10 shrink-0 place-items-center rounded-xl" style={{ background: category.tint, color: category.color }}>
      <Icon aria-hidden className="size-5" />
    </span>
  )
}

const markColor = { amount: 'text-coin', place: 'text-place' }

type ListeningProps = {
  words: { text: string; mark?: 'amount' | 'place' }[]
  spoken: number
  thinking: boolean
  onSend: () => void
}

function Listening({ words, spoken, thinking, onSend }: ListeningProps) {
  return (
    <div className="flex h-full flex-col items-center bg-night px-6 pt-7 pb-8 text-paper">
      <p className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${thinking ? 'bg-white/10' : 'bg-record/20 text-[#ffb3b3]'}`}>
        {!thinking && <span className="size-2 rounded-full bg-record" />}
        {thinking ? 'Entendendo' : 'Ouvindo'}
      </p>
      <p className="mt-12 min-h-40 w-full font-title text-[1.7rem] leading-tight font-semibold">
        {words.slice(0, spoken).map((word, index) => (
          <span key={index} className={word.mark && markColor[word.mark]}>
            {word.text}{' '}
          </span>
        ))}
      </p>
      <div aria-hidden className="mt-4 flex h-16 items-center gap-1">
        {waveBars.map((height, index) => (
          <span
            key={index}
            className={`w-1 rounded-full bg-coin ${thinking ? 'scale-y-30 opacity-40' : 'animate-wave'}`}
            style={{ height, animationDelay: `${(index % 7) * -130}ms` }}
          />
        ))}
      </div>
      <button
        type="button"
        onClick={onSend}
        disabled={thinking}
        aria-label={thinking ? 'Entendendo a frase' : 'Enviar a frase'}
        className={`mt-auto grid size-23 place-items-center rounded-full ${thinking ? 'bg-ink ring-1 ring-white/20' : 'bg-record ring-8 ring-record/25'}`}
      >
        {thinking ? (
          <span className="flex gap-1.5">
            {[0, 1, 2].map((dot) => (
              <span key={dot} className="size-2.5 animate-dot rounded-full bg-coin" style={{ animationDelay: `${dot * 200}ms` }} />
            ))}
          </span>
        ) : (
          <Mic aria-hidden className="size-9" />
        )}
      </button>
      <p className="mt-6 h-6 font-title font-semibold">{thinking ? '' : 'Toque para enviar'}</p>
    </div>
  )
}

function Review({ phrase, onRetry, onConfirm }: { phrase: Phrase; onRetry: () => void; onConfirm: () => void }) {
  const rows = [
    { label: 'Produto', value: phrase.product },
    ...(phrase.place ? [{ label: 'Lugar', value: phrase.place }] : []),
    { label: 'Categoria', value: phrase.category.name, category: phrase.category },
    { label: 'Data', value: `Hoje, ${today()} de ${monthShort()}.` },
    { label: 'Pagamento', value: phrase.payment },
  ]
  const Icon = phrase.category.icon

  return (
    <div className="flex h-full flex-col bg-backdrop">
      <div className="px-4 pt-5 pb-4">
        <p className="text-right text-xs font-semibold text-soft">Você disse</p>
        <p className="mt-1.5 ml-8 rounded-2xl rounded-br-sm bg-ink px-4 py-3 text-sm leading-snug text-paper">
          “{fullText(phrase)}”
        </p>
      </div>
      <div className="flex flex-1 animate-sheet flex-col rounded-t-[1.75rem] bg-white px-5 pt-5 pb-5">
        <div className="flex items-center justify-between gap-2">
          <p className="font-title text-lg font-bold">Entendi assim</p>
          <p className="flex items-center gap-1 rounded-full bg-[#e1f5ea] px-2.5 py-1 text-xs font-semibold text-income">
            <Check aria-hidden className="size-3.5" />
            Tudo preenchido
          </p>
        </div>
        <p className={`mt-3 font-mono text-[2.1rem] leading-tight font-medium tracking-tight ${phrase.type === 'despesa' ? 'text-expense' : 'text-income'}`}>
          {reais(phrase.total)}
        </p>
        <dl className="mt-2">
          {rows.map((row) => (
            <div key={row.label} className="flex min-h-10 items-center border-b border-line text-sm">
              <dt className="w-24 shrink-0 text-muted">{row.label}</dt>
              <dd className="font-semibold">
                {row.category ? (
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1"
                    style={{ background: row.category.tint, color: row.category.color }}
                  >
                    <Icon aria-hidden className="size-4" />
                    {row.value}
                  </span>
                ) : (
                  row.value
                )}
              </dd>
            </div>
          ))}
        </dl>
        {(phrase.installments || phrase.repeats) && (
          <p className="mt-3 flex gap-2.5 rounded-2xl bg-paper px-3.5 py-2.5 text-[0.8125rem] leading-snug text-soft">
            <Repeat2 aria-hidden className="mt-0.5 size-4 shrink-0 text-ink" />
            <span>
              Vou lançar {reais(phrase.monthly)} todo dia {today()}
              {phrase.installments ? `, até ${monthLong(phrase.installments - 1)}.` : ', até você cancelar.'}
            </span>
          </p>
        )}
        <div className="mt-auto grid grid-cols-[1fr_1.3fr] gap-2.5 pt-3">
          <button type="button" onClick={onRetry} className="h-12 rounded-2xl border border-line bg-paper text-sm font-semibold hover:bg-line">
            Falar de novo
          </button>
          <button type="button" onClick={onConfirm} className="h-12 rounded-2xl bg-coin text-sm font-bold hover:bg-[#ffd75f]">
            Confirmar
          </button>
        </div>
      </div>
    </div>
  )
}
