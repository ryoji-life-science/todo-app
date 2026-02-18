import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { AddTodo } from '@/components/add-todo'
import { TodoList } from '@/components/todo-list'
import { getTodos } from '@/actions/todos'
import { ClipboardList } from 'lucide-react'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const todos = await getTodos()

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
            <AddTodo />
            <TodoList todos={todos} />
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
