'use server'

import { db, initDb } from '@/lib/db'
import { revalidatePath } from 'next/cache'

export type Todo = {
  id: number
  title: string
  completed: boolean
  created_at: string
}

async function ensureTable() {
  await initDb()
}

export async function getTodos(): Promise<Todo[]> {
  await ensureTable()
  const result = await db.execute('SELECT * FROM todos ORDER BY created_at DESC')
  return result.rows.map((row) => ({
    id: row.id as number,
    title: row.title as string,
    completed: (row.completed as number) === 1,
    created_at: row.created_at as string,
  }))
}

export async function addTodo(title: string) {
  if (!title.trim()) return
  await ensureTable()
  await db.execute({
    sql: 'INSERT INTO todos (title) VALUES (?)',
    args: [title.trim()],
  })
  revalidatePath('/')
}

export async function toggleTodo(id: number) {
  await ensureTable()
  await db.execute({
    sql: 'UPDATE todos SET completed = CASE WHEN completed = 0 THEN 1 ELSE 0 END WHERE id = ?',
    args: [id],
  })
  revalidatePath('/')
}

export async function deleteTodo(id: number) {
  await ensureTable()
  await db.execute({
    sql: 'DELETE FROM todos WHERE id = ?',
    args: [id],
  })
  revalidatePath('/')
}
