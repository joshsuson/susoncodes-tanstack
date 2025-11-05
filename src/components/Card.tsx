function formatDate(dateString: string) {
  const date = new Date(dateString)
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const year = date.getFullYear()
  return `${month}/${day}/${year}`
}

export default function Card({ data }) {
  const isBlog = data._type === 'blog'

  return (
    <div box-="round" shear-="top" className="max-w-2xl">
      <div className="flex items-center justify-between">
        <span is-="badge" variant-={isBlog ? 'red' : 'blue'} className="ml-2">
          {isBlog ? 'Blog' : 'Project'}
        </span>
        <span className="bg-(--background0) mr-2 px-2">
          {formatDate(data._updatedAt)}
        </span>
      </div>
      <div className="p-4">
        <h2 className="text-lg font-bold mb-2 text-(--yellow)">
          # {data.title}
        </h2>
        <p>{isBlog ? data.excerpt : data.description}</p>
      </div>
      <div className="flex items-center justify-end-safe pr-4">
        <button variant-="green">
          {isBlog ? 'Read Post >' : 'Check Out Project >'}
        </button>
      </div>
    </div>
  )
}
