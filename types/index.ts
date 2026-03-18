export interface QAPair {
  id: string
  ko_question: string
  en_question: string
  ko_answer: string
  en_answer: string
}

export interface Session {
  date: string
  repo: string
  source_files: string[]
  pairs: QAPair[]
}
