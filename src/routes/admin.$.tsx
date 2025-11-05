import { createFileRoute } from '@tanstack/react-router'
import { Studio } from 'sanity'
import config from '../../sanity.config'

export const Route = createFileRoute('/admin/$')({
  component: SanityStudio,
})

function SanityStudio() {
  return (
    <div id="app">
      <Studio config={config} />
    </div>
  )
}
