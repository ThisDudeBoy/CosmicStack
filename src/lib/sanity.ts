import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'
import type { SanityImageSource } from '@sanity/image-url/lib/types/types'

// Configuration Sanity
export const client = createClient({
  projectId: 'YOUR_PROJECT_ID', // Remplacer par votre Project ID
  dataset: 'production',
  useCdn: true, // `false` si vous voulez des données fraîches
  apiVersion: '2024-01-01', // Version de l'API
})

// Builder pour les URLs d'images
const builder = imageUrlBuilder(client)

export function urlFor(source: SanityImageSource) {
  return builder.image(source)
}

// Types pour les données Sanity
export interface BlogPost {
  _id: string
  title: string
  slug: {
    current: string
  }
  author: Author
  publishedAt: string
  excerpt?: string
  body: any[] // Portable Text
  mainImage?: {
    asset: {
      _ref: string
    }
    alt?: string
  }
  categories?: Category[]
}

export interface Author {
  _id: string
  name: string
  slug: {
    current: string
  }
  bio?: string
  image?: {
    asset: {
      _ref: string
    }
    alt?: string
  }
}

export interface Category {
  _id: string
  title: string
  slug: {
    current: string
  }
  description?: string
}

// Fonctions utilitaires pour récupérer les données
export async function getAllPosts(): Promise<BlogPost[]> {
  return await client.fetch(`
    *[_type == "post"] | order(publishedAt desc) {
      _id,
      title,
      slug,
      author->{
        _id,
        name,
        slug,
        image
      },
      publishedAt,
      excerpt,
      mainImage,
      categories[]->{
        _id,
        title,
        slug
      }
    }
  `)
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  return await client.fetch(`
    *[_type == "post" && slug.current == $slug][0] {
      _id,
      title,
      slug,
      author->{
        _id,
        name,
        slug,
        bio,
        image
      },
      publishedAt,
      excerpt,
      body,
      mainImage,
      categories[]->{
        _id,
        title,
        slug,
        description
      }
    }
  `, { slug })
}

export async function getAllAuthors(): Promise<Author[]> {
  return await client.fetch(`
    *[_type == "author"] | order(name asc) {
      _id,
      name,
      slug,
      bio,
      image
    }
  `)
}

export async function getAllCategories(): Promise<Category[]> {
  return await client.fetch(`
    *[_type == "category"] | order(title asc) {
      _id,
      title,
      slug,
      description
    }
  `)
}