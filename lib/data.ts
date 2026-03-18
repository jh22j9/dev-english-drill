import fs from 'fs'
import path from 'path'
import { Session } from '@/types'

const dataDir = path.join(process.cwd(), 'data')

export function getAllSessions(): Session[] {
  if (!fs.existsSync(dataDir)) return []
  const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.json'))
  return files
    .map(file => {
      const content = fs.readFileSync(path.join(dataDir, file), 'utf-8')
      return JSON.parse(content) as Session
    })
    .sort((a, b) => b.date.localeCompare(a.date))
}

export function getAllPairs() {
  return getAllSessions().flatMap(session =>
    session.pairs.map(pair => ({ ...pair, date: session.date, repo: session.repo }))
  )
}
