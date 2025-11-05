import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { markdownSchema } from 'sanity-plugin-markdown'
import {
  aboutMeType,
  blogType,
  factCategoriesType,
  factsAboutMeType,
  homePageType,
  projectsType,
} from './src/sanity/schemas'

export default defineConfig({
  projectId: '7flkyi0m',
  dataset: 'production',
  basePath: '/admin',
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('Home Page')
              .child(
                S.document().schemaType('homePage').documentId('homePage'),
              ),
            S.listItem()
              .title('About Me')
              .child(S.document().schemaType('aboutMe').documentId('aboutMe')),
            S.listItem()
              .title('Fact Categories')
              .child(S.documentTypeList('factCategories')),
            S.listItem()
              .title('Facts About Me')
              .child(S.documentTypeList('factsAboutMe')),
            S.listItem().title('Blog').child(S.documentTypeList('blog')),
            S.listItem()
              .title('Projects')
              .child(S.documentTypeList('projects')),
          ]),
    }),
    visionTool(),
    markdownSchema(),
  ],
  schema: {
    types: [
      homePageType,
      aboutMeType,
      factCategoriesType,
      factsAboutMeType,
      blogType,
      projectsType,
    ],
  },
})
