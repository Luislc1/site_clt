import { useState } from 'react'

const themes = [
  { id: 'claro', label: 'Claro', image: './inicio.webp', height: 2760 },
  { id: 'escuro', label: 'Black piano', image: './inicio-escuro.webp', height: 1688 },
]

export function Screens() {
  const [theme, setTheme] = useState(themes[0])
  const dark = theme.id === 'escuro'

  return (
    <section id="telas" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="max-w-2xl text-3xl leading-tight sm:text-[2.75rem]">O que se repete, o app lança por você</h2>
        <p className="mt-4 max-w-[34rem] text-lg leading-relaxed text-soft">
          Assinatura, aluguel e parcela somem da memória, mas não da fatura. No CLT, você conta uma vez e eles entram
          todo mês.
        </p>

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          <article className="grid overflow-hidden rounded-[2rem] bg-fixed text-white md:grid-cols-2 lg:col-span-12">
            <div className="p-8 sm:p-12 md:self-center">
              <h3 className="text-2xl sm:text-4xl">Custos fixos</h3>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-white/90">
                Quanto do mês já está comprometido, em que dia cada cobrança cai e quando cada parcela termina.
              </p>
            </div>
            <Screen src="./custos-fixos.webp" height={2000} alt="Tela Custos fixos, com o total por mês, o calendário de cobranças e a lista de contas" className="h-[26rem] md:mt-12 md:h-[30rem]" />
          </article>

          <article className="overflow-hidden rounded-[2rem] bg-reserve text-white lg:col-span-5">
            <div className="p-8 sm:p-10">
              <h3 className="text-2xl sm:text-3xl">Reserva</h3>
              <p className="mt-3 max-w-md leading-relaxed text-white/90">
                Mostra quantos meses de custos fixos a sua reserva de emergência cobre, e quanto falta para a próxima meta.
              </p>
            </div>
            <Screen src="./reserva.webp" height={1720} alt="Tela Reserva, com o total guardado e os meses cobertos" className="h-[25rem]" />
          </article>

          <article className={`overflow-hidden rounded-[2rem] transition-colors duration-300 lg:col-span-7 ${dark ? 'bg-black text-white' : 'bg-coin'}`}>
            <div className="p-8 sm:p-10">
              <h3 className="text-2xl sm:text-3xl">Início</h3>
              <p className={`mt-3 max-w-md leading-relaxed ${dark ? 'text-white/80' : 'text-coin-label'}`}>
                Abre em quanto sobrou no mês. Logo abaixo, para onde foi o dinheiro.
              </p>
              <div role="group" aria-label="Tema da tela" className={`mt-5 inline-flex rounded-full p-1 ${dark ? 'bg-white/15' : 'bg-coin-light'}`}>
                {themes.map((option) => {
                  const selected = option.id === theme.id
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setTheme(option)}
                      className={`min-h-11 rounded-full px-5 text-sm font-semibold ${selected ? (dark ? 'bg-coin text-ink' : 'bg-ink text-white') : ''}`}
                    >
                      {option.label}
                    </button>
                  )
                })}
              </div>
            </div>
            <Screen src={theme.image} height={theme.height} alt={`Tela Início no tema ${theme.label.toLowerCase()}, com o saldo do mês e os gastos por categoria`} className="h-[23.5rem]" />
          </article>
        </div>
      </div>
    </section>
  )
}

function Screen({ src, height, alt, className }: { src: string; height: number; alt: string; className: string }) {
  return (
    <div className={`overflow-hidden px-6 ${className}`}>
      <div className="mx-auto max-w-[21rem] overflow-hidden rounded-t-[2.4rem] border-8 border-b-0 border-ink ring-1 ring-white/15">
        <img src={src} alt={alt} width={780} height={height} loading="lazy" className="block h-auto w-full" />
      </div>
    </div>
  )
}
