import { createFileRoute, Link } from '@tanstack/react-router'

function IndexPage() {
  return (
    <main id="index-page">
      <h1>Stale child head repro</h1>
      <ol>
        <li>
          Open <Link to="/child" search={{ fail: false }}>successful child route</Link> first.
        </li>
        <li>
          Then click <Link to="/child" search={{ fail: true }}>same child route with parent beforeLoad error</Link>.
        </li>
      </ol>
    </main>
  )
}

export const Route = createFileRoute('/')({
  component: IndexPage,
  head: () => ({
    meta: [{ title: 'Index title' }],
  }),
})
