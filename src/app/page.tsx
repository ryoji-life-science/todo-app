import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { AddTodo } from '@/components/add-todo'
import { TodoList } from '@/components/todo-list'
import { getTodos, type Todo } from '@/actions/todos'
import { ClipboardList } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function Home() {
  let todos: Todo[] = []
  let error: string | null = null

  try {
    todos = await getTodos()
  } catch (e) {
    error = e instanceof Error ? e.message : 'DB接続に失敗しました'
  }

  return (
    <main className="min-h-screen bg-background p-4 sm:p-8">
      <div className="mx-auto max-w-lg">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <ClipboardList className="h-5 w-5" />
              ToDo
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {error ? (
              <p className="text-sm text-destructive">{error}</p>
            ) : (
              <>
                <AddTodo />
                <TodoList todos={todos} />
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
