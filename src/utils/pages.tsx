import { createServerFn } from '@tanstack/react-start'
import sanityClient from '@/sanity/lib/client'
import { homePageQuery } from '@/sanity/sanity.queries'

export const fetchHomePageData = createServerFn({ method: 'GET' }).handler(
  async () => {
    const homePage = sanityClient.fetch(homePageQuery)
    return homePage
  },
)
