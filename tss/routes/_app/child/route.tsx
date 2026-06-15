import { createFileRoute, Link } from '@tanstack/react-router'

function ChildPage() {
  return (
    <section id="child-page">
      <h2>Child route rendered successfully</h2>
      <p>
        The current title should be <code>Child success title</code>.
      </p>
      <p>
        Now navigate to <Link to="/child" search={{ fail: true }}>the same route with parent beforeLoad failure</Link>.
      </p>
    </section>
  )
}

export const Route = createFileRoute('/_app/child')({
  component: ChildPage,
  head: () => {
    console.log('CHILD_HEAD_EXECUTED')
    return {
      meta: [{ title: 'Child success title' }],
    }
  },
})
