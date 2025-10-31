import { useState } from 'react'
import { Heart, Star, Share2 } from 'lucide-react'

interface BlogCardProps {
  title: string
  excerpt: string
  author: string
  publishedAt: string
  imageUrl?: string
  slug: string
}

export default function BlogCard({ 
  title, 
  excerpt, 
  author, 
  publishedAt, 
  imageUrl,
  slug 
}: BlogCardProps) {
  const [liked, setLiked] = useState(false)
  const [starred, setStarred] = useState(false)

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <article className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      {imageUrl && (
        <div className="aspect-video overflow-hidden">
          <img 
            src={imageUrl} 
            alt={title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      
      <div className="p-6">
        <header className="mb-4">
          <h3 className="text-xl font-bold text-gray-900 mb-2 hover:text-blue-600 transition-colors">
            <a href={`/blog/${slug}`}>{title}</a>
          </h3>
          <div className="flex items-center text-sm text-gray-600 mb-3">
            <span>Par {author}</span>
            <span className="mx-2">•</span>
            <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
          </div>
        </header>

        <p className="text-gray-700 leading-relaxed mb-4 line-clamp-3">
          {excerpt}
        </p>

        <footer className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setLiked(!liked)}
              className={`flex items-center space-x-1 px-3 py-1 rounded-full transition-colors ${
                liked 
                  ? 'bg-red-100 text-red-600' 
                  : 'hover:bg-gray-100 text-gray-600'
              }`}
            >
              <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
              <span className="text-sm">J'aime</span>
            </button>

            <button
              onClick={() => setStarred(!starred)}
              className={`flex items-center space-x-1 px-3 py-1 rounded-full transition-colors ${
                starred 
                  ? 'bg-yellow-100 text-yellow-600' 
                  : 'hover:bg-gray-100 text-gray-600'
              }`}
            >
              <Star className={`w-4 h-4 ${starred ? 'fill-current' : ''}`} />
              <span className="text-sm">Favoris</span>
            </button>
          </div>

          <button className="flex items-center space-x-1 text-gray-600 hover:text-blue-600 transition-colors">
            <Share2 className="w-4 h-4" />
            <span className="text-sm">Partager</span>
          </button>
        </footer>
      </div>
    </article>
  )
}