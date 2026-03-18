import { getAllPairs } from '@/lib/data'
import QuizClient from '@/components/QuizClient'

export default function QuizPage() {
  const pairs = getAllPairs()
  return <QuizClient pairs={pairs} />
}
