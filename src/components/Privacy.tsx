import { PRIVACY_URL, REPO_URL } from '../data/links'

const stays = ['Lançamentos, salários e reserva', 'A chave da IA, no cofre do sistema', 'O arquivo de backup, onde você escolher']
const goes = ['O texto da frase, nunca o áudio', 'A data de hoje e a lista de categorias', 'Os nomes dos seus custos fixos, para achar o que cancelar']

export function Privacy() {
  return (
    <section id="privacidade" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="max-w-2xl text-3xl leading-tight sm:text-[2.75rem]">Suas contas ficam no seu celular</h2>
        <p className="mt-4 max-w-[34rem] text-lg leading-relaxed text-soft">
          O CLT não tem login nem servidor. Para entender o que você fala, ele usa Gemini, OpenAI ou Claude com a sua
          própria chave.
        </p>
        <div className="mt-12 grid gap-10 md:grid-cols-[1.4fr_1fr] md:gap-0">
          <div className="rounded-[2rem] bg-paper p-8 sm:p-10">
            <h3 className="text-xl sm:text-2xl">Fica no aparelho</h3>
            <ul className="mt-5 space-y-3 text-lg leading-snug">
              {stays.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="md:border-l-2 md:border-dashed md:border-backdrop md:py-10 md:pl-10 md:ml-10">
            <h3 className="text-xl sm:text-2xl">Vai para a IA que você escolheu</h3>
            <ul className="mt-5 space-y-3 leading-snug text-soft">
              {goes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-10 max-w-[42rem] leading-relaxed text-soft">
          Quem transforma a voz em texto é o reconhecimento de fala do Android ou do iOS. O código é aberto para leitura:{' '}
          <a href={REPO_URL} className="font-semibold text-coin-text underline underline-offset-4">
            confira no GitHub
          </a>
          . Os detalhes estão na{' '}
          <a href={PRIVACY_URL} className="font-semibold text-coin-text underline underline-offset-4">
            política de privacidade
          </a>
          .
        </p>
      </div>
    </section>
  )
}
