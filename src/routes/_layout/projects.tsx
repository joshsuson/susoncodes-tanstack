import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_layout/projects')({
  component: ProjectPageComponent,
})

function ProjectPageComponent() {
  return <div>Hello "/projects"!</div>
}
