'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { addTodo } from '@/actions/todos'

export function AddTodo() {
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim() || loading) return
    setLoading(true)
    try {
      await addTodo(title)
      setTitle('')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <Input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="新しいタスクを入力..."
        disabled={loading}
        className="flex-1"
      />
      <Button type="submit" disabled={!title.trim() || loading} size="icon">
        <Plus className="h-4 w-4" />
      </Button>
    </form>
  )
}
