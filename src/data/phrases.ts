import { Clapperboard, ShoppingBag, TrendingUp, Utensils, type LucideIcon } from 'lucide-react'

export type Segment = { text: string; mark?: 'amount' | 'place' }

export type Category = { name: string; icon: LucideIcon; tint: string; color: string }

export type Phrase = {
  id: string
  label: string
  segments: Segment[]
  type: 'despesa' | 'receita'
  total: number
  monthly: number
  product: string
  place?: string
  category: Category
  payment: string
  installments?: number
  repeats?: boolean
}

const food: Category = { name: 'Alimentação', icon: Utensils, tint: '#FFF1E0', color: '#944E02' }
const online: Category = { name: 'Compras online', icon: ShoppingBag, tint: '#FAE6F8', color: '#A4029C' }
const subscription: Category = { name: 'Assinaturas', icon: Clapperboard, tint: '#FDE4EE', color: '#B40A58' }
const extra: Category = { name: 'Renda extra', icon: TrendingUp, tint: '#E1F5EA', color: '#057739' }

export const phrases: Phrase[] = [
  {
    id: 'almoco',
    label: 'Almoço no Pix',
    segments: [
      { text: 'Almocei no' },
      { text: 'Restaurante da Maria,', mark: 'place' },
      { text: '32 reais,', mark: 'amount' },
      { text: 'no Pix' },
    ],
    type: 'despesa',
    total: 32,
    monthly: 32,
    product: 'Almoço',
    place: 'Restaurante da Maria',
    category: food,
    payment: 'Pix, à vista',
  },
  {
    id: 'fone',
    label: 'Compra em 3 vezes',
    segments: [
      { text: 'Comprei um fone na' },
      { text: 'Amazon,', mark: 'place' },
      { text: '450 reais em 3 vezes', mark: 'amount' },
    ],
    type: 'despesa',
    total: 450,
    monthly: 150,
    product: 'Fone',
    place: 'Amazon',
    category: online,
    payment: 'Parcelado',
    installments: 3,
  },
  {
    id: 'netflix',
    label: 'Assinatura mensal',
    segments: [
      { text: 'Assinei a' },
      { text: 'Netflix,', mark: 'place' },
      { text: '55,90 por mês', mark: 'amount' },
    ],
    type: 'despesa',
    total: 55.9,
    monthly: 55.9,
    product: 'Netflix',
    category: subscription,
    payment: 'Todo mês',
    repeats: true,
  },
  {
    id: 'freela',
    label: 'Dinheiro que entrou',
    segments: [{ text: 'Recebi' }, { text: '300 reais', mark: 'amount' }, { text: 'de um freela' }],
    type: 'receita',
    total: 300,
    monthly: 300,
    product: 'Freela',
    category: extra,
    payment: 'Recebido',
  },
]

export const fullText = (phrase: Phrase) => phrase.segments.map((segment) => segment.text).join(' ')
