'use client'

import { useState } from 'react'
import { TodoItem } from '@/components/todo-item'
import { Button } from '@/components/ui/button'
import type { Todo } from '@/actions/todos'

type Filter = 'all' | 'active' | 'completed'

export function TodoList({ todos }: { todos: Todo[] }) {
  const [filter, setFilter] = useState<Filter>('all')

  const filtered = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  const activeCount = todos.filter((t) => !t.completed).length

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {activeCount} 件の未完了タスク
        </p>
        <div className="flex gap-1">
          {(['all', 'active', 'completed'] as const).map((f) => (
            <Button
              key={f}
              variant={filter === f ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setFilter(f)}
            >
              {f === 'all' ? 'すべて' : f === 'active' ? '未完了' : '完了済み'}
            </Button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        {filtered.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            {filter === 'all'
              ? 'タスクがありません。新しいタスクを追加しましょう！'
              : filter === 'active'
                ? '未完了のタスクはありません'
                : '完了済みのタスクはありません'}
          </p>
        ) : (
          filtered.map((todo) => <TodoItem key={todo.id} todo={todo} />)
        )}
      </div>
    </div>
  )
}
