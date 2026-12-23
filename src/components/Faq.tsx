import { Plus } from 'lucide-react'

const questions = [
  {
    question: 'E se a IA entender errado?',
    answer:
      'Nada é salvo sem você confirmar. Na tela “Entendi assim”, toque no que estiver errado para corrigir, ou fale de novo.',
  },
  {
    question: 'Funciona sem internet?',
    answer: 'A voz precisa de internet. Sem conexão, ou sem chave cadastrada, você lança digitando.',
  },
  {
    question: 'Quanto custa a IA?',
    answer:
      'Depende do serviço e do modelo que você escolher. A cobrança, quando existe, é feita direto pelo serviço na conta da sua chave.',
  },
  {
    question: 'Como levo meus dados para outro celular?',
    answer:
      'Exporte o backup em Ajustes e importe no aparelho novo. A chave da IA não vai no arquivo, então cadastre de novo.',
  },
]

export function Faq() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1.6fr]">
        <h2 className="text-3xl leading-tight sm:text-[2.75rem]">Dúvidas comuns</h2>
        <div>
          {questions.map((item) => (
            <details key={item.question} className="group border-b border-backdrop first:border-t">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 font-title text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {item.question}
                <Plus aria-hidden className="size-5 shrink-0 transition-transform group-open:rotate-45" />
              </summary>
              <p className="max-w-[36rem] pb-6 leading-relaxed text-soft">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
