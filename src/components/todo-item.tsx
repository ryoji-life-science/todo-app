'use client'

import { useState } from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'
import { Trash2 } from 'lucide-react'
import { toggleTodo, deleteTodo, type Todo } from '@/actions/todos'
import { cn } from '@/lib/utils'

export function TodoItem({ todo }: { todo: Todo }) {
  const [loading, setLoading] = useState(false)

  async function handleToggle() {
    setLoading(true)
    try {
      await toggleTodo(todo.id)
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete() {
    setLoading(true)
    try {
      await deleteTodo(todo.id)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={cn(
      'flex items-center gap-3 rounded-lg border p-3 transition-opacity',
      loading && 'opacity-50'
    )}>
      <Checkbox
        checked={todo.completed}
        onCheckedChange={handleToggle}
        disabled={loading}
      />
      <span className={cn(
        'flex-1 text-sm',
        todo.completed && 'text-muted-foreground line-through'
      )}>
        {todo.title}
      </span>
      <Button
        variant="ghost"
        size="icon"
        onClick={handleDelete}
        disabled={loading}
        className="h-8 w-8 text-muted-foreground hover:text-destructive"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  )
}
