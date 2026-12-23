import { useState } from 'react'
import { REPO_URL } from '../data/links'
import { phrases } from '../data/phrases'
import { Demo } from './Demo'

const nav = [
  { href: '#frases', label: 'O que falar' },
  { href: '#telas', label: 'Telas' },
  { href: '#privacidade', label: 'Privacidade' },
  { href: '#instalar', label: 'Instalar' },
]

export function Hero() {
  const [request, setRequest] = useState({ index: 0, run: 0 })
  const play = (index: number) => {
    setRequest((current) => ({ index, run: current.run + 1 }))
    document.getElementById('demo')?.scrollIntoView({ block: 'nearest' })
  }

  return (
    <header className="relative overflow-hidden bg-coin">
      <div
        aria-hidden
        className="absolute top-1/2 right-[-18rem] size-[60rem] -translate-y-1/2 rounded-full border-[5rem] border-white/25 lg:right-[-8rem]"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-center justify-between py-6">
          <a href="./" aria-label="CLT, início">
            <img src="./logo.svg" alt="" width={123} height={40} className="h-10 w-auto" />
          </a>
          <nav aria-label="Seções" className="hidden gap-8 text-[0.9375rem] font-medium md:flex">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="underline-offset-6 hover:underline">
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="grid items-center gap-14 pt-8 pb-16 lg:grid-cols-[1.15fr_1fr] lg:gap-10 lg:pt-4 lg:pb-20">
          <div>
            <h1 className="text-[clamp(3.25rem,9vw,6.5rem)] leading-[0.95] tracking-[-0.045em]">
              Falou,
              <br />
              tá anotado.
            </h1>
            <p className="mt-7 max-w-[30rem] text-lg leading-relaxed text-coin-label sm:text-xl">
              O CLT é um app de controle financeiro por voz. Você conta o gasto, confere o que ele entendeu e
              confirma.
            </p>

            <div className="mt-10">
              <p id="escolha" className="font-semibold">
                Escolha uma frase e veja no celular
              </p>
              <div role="group" aria-labelledby="escolha" className="mt-3 flex max-w-[30rem] flex-wrap gap-2.5">
                {phrases.map((phrase, index) => (
                  <button
                    key={phrase.id}
                    type="button"
                    aria-pressed={request.index === index}
                    onClick={() => play(index)}
                    className="min-h-11 rounded-full bg-coin-light px-5 text-[0.9375rem] font-medium transition-colors hover:bg-white aria-pressed:bg-ink aria-pressed:text-white"
                  >
                    {phrase.label}
                  </button>
                ))}
              </div>
            </div>

            <a
              href={REPO_URL}
              className="mt-8 inline-block py-2 font-semibold underline decoration-2 underline-offset-6 hover:decoration-4"
            >
              Ver o código no GitHub
            </a>
          </div>

          <div id="demo" className="scroll-my-6">
            <Demo phrase={phrases[request.index]} run={request.run} />
          </div>
        </div>
      </div>
    </header>
  )
}
