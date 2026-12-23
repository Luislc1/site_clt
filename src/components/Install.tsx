import { REPO_URL } from '../data/links'

const commands = ['git clone https://github.com/Luislc1/clt.git', 'cd clt', 'flutter pub get', 'flutter run']

export function Install() {
  return (
    <footer id="instalar" className="bg-coin">
      <div className="mx-auto max-w-6xl px-5 pt-20 pb-10 sm:px-8 sm:pt-28">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl leading-tight sm:text-[2.75rem]">Instale pelo código</h2>
            <p className="mt-4 max-w-[30rem] text-lg leading-relaxed text-coin-label">
              O CLT não está na App Store nem no Google Play. Com o Flutter instalado, conecte o celular e rode estes
              comandos.
            </p>
            <a
              href={`${REPO_URL}#readme`}
              className="mt-7 inline-flex min-h-13 items-center rounded-[1.125rem] bg-ink px-7 font-bold text-white hover:bg-night"
            >
              Abrir o guia no GitHub
            </a>
          </div>
          <pre tabIndex={0} aria-label="Comandos de instalação" className="overflow-x-auto rounded-[1.75rem] bg-ink p-6 font-mono text-sm leading-8 text-paper sm:p-8">
            <code>{commands.join('\n')}</code>
          </pre>
        </div>
        <div className="mt-20 flex flex-wrap items-center justify-between gap-4">
          <img src="./logo.svg" alt="CLT" width={98} height={32} className="h-8 w-auto" />
          <p className="text-sm text-coin-label">Controle financeiro por voz, para Android e iOS</p>
        </div>
      </div>
    </footer>
  )
}
