import { defineQuery } from 'groq'

export const homePageQuery =
  defineQuery(`*[_type == "homePage" && _id == "homePage"][0]{
  _id,
  heading
}`)

export const allFactsQuery =
  defineQuery(`*[_type == "factsAboutMe"] | order(dateEntered desc){
  _id,
  fact,
  dateEntered,
  categories[]->{
    _id,
    category
  }
}`)

export const allBlogPostsQuery =
  defineQuery(`*[_type == "blog"] | order(_createdAt desc){
  _id,
  title,
  featuredImage,
  excerpt,
  content,
  _updatedAt
}`)

export const allProjectsQuery =
  defineQuery(`*[_type == "projects"] | order(_createdAt desc){
  _id,
  title,
  featuredImage,
  content,
  _updatedAt
}`)

export const allBlogAndProjectsQuery =
  defineQuery(`*[_type in ["blog", "projects"]] | order(_createdAt desc){
  _id,
  _type,
  title,
  featuredImage,
  excerpt,
  description,
  content,
  _updatedAt
}`)
