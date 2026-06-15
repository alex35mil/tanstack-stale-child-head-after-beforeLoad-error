import { createFileRoute, Link, Outlet } from '@tanstack/react-router'

function AppLayout() {
  return (
    <main id="app-layout">
      <h1>App layout</h1>
      <p>
        <Link to="/child" search={{ fail: false }}>Success</Link>
        {' | '}
        <Link to="/child" search={{ fail: true }}>Parent beforeLoad error</Link>
      </p>
      <Outlet />
    </main>
  )
}

function AppErrorComponent({ error }: { error: unknown }) {
  return (
    <section id="app-error-component">
      <h2>App route error component rendered</h2>
      <pre>{error instanceof Error ? error.message : String(error)}</pre>
      <p id="current-title-from-error-component">
        Client document.title: {typeof document === 'undefined' ? 'SSR' : document.title}
      </p>
      <p>
        Expected title after this error: <code>App error title</code>
      </p>
      <p>
        If this displays <code>Child success title</code>, stale child meta leaked through.
      </p>
    </section>
  )
}

export const Route = createFileRoute('/_app')({
  validateSearch: (search: Record<string, unknown>) => ({
    fail: search.fail === true || search.fail === 'true',
  }),
  beforeLoad: ({ search }) => {
    if (search.fail) {
      console.log('APP_BEFORE_LOAD_THROW_HIT')
      throw new Error('App beforeLoad failed')
    }
  },
  component: AppLayout,
  errorComponent: AppErrorComponent,
  head: ({ match }) => ({
    meta: [
      {
        title: match.error ? 'App error title' : 'App layout title',
      },
    ],
  }),
})
