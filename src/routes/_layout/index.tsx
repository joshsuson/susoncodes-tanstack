import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { fetchHomePageData } from '@/utils/pages'
import Logo from '@/components/Logo'
import { allProjectsAndBlogsQueryOptions } from '@/utils/data'
import Card from '@/components/Card'

export const Route = createFileRoute('/_layout/')({
  component: HomePage,
  loader: async () => {
    const homePageData = await fetchHomePageData()

    return { homePage: homePageData }
  },
})

function HomePage() {
  const { homePage } = Route.useLoaderData()
  const { data: allProjectsAndBlogs } = useQuery(
    allProjectsAndBlogsQueryOptions(),
  )

  return (
    <div className="max-w-7xl mx-auto mt-12">
      <div className="max-w-3xl mx-auto">
        <Logo letterColor="var(--orange)" shadowColor="var(--background3)" />
      </div>
      <h1 className="mb-24 mt-12 text-center text-(--aqua) font-bold text-2xl">
        # {homePage?.heading}
      </h1>
      <div>
        <h2 className="mb-6 text-(--purple)">My Recent Stuff</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {allProjectsAndBlogs?.map((card) => (
            <Card key={card.id} data={card} />
          ))}
        </div>
      </div>
    </div>
  )
}
