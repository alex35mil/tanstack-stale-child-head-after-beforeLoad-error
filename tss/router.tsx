import { createRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'

export function getRouter() {
  return createRouter({
    routeTree,
    defaultErrorComponent: ({ error }: { error: unknown }) => (
      <main id="default-error-component">
        <h1>Default error component</h1>
        <pre>{error instanceof Error ? error.message : String(error)}</pre>
      </main>
    ),
  })
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
