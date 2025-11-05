import { createServerFn } from '@tanstack/react-start'
import { queryOptions } from '@tanstack/react-query'
import sanityClient from '@/sanity/lib/client'
import { allBlogAndProjectsQuery, allFactsQuery } from '@/sanity/sanity.queries'

export const fetchAllFactsAboutMe = createServerFn().handler(async () => {
  const allFacts = await sanityClient.fetch(allFactsQuery)

  return allFacts
})

export const allFactsQueryOptions = () =>
  queryOptions({
    queryKey: ['allFacts'],
    queryFn: () => fetchAllFactsAboutMe(),
  })

export const fetchAllProjectsAndBlogs = createServerFn().handler(async () => {
  const allProjectsAndBlogs = await sanityClient.fetch(allBlogAndProjectsQuery)

  return allProjectsAndBlogs
})

export const allProjectsAndBlogsQueryOptions = () =>
  queryOptions({
    queryKey: ['allProjectsAndBlogs'],
    queryFn: () => fetchAllProjectsAndBlogs(),
  })
