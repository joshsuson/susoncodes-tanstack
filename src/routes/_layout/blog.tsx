import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_layout/blog')({
  component: BlogPageComponent,
})

function BlogPageComponent() {
  return <div>Hello "/blog"!</div>
}
