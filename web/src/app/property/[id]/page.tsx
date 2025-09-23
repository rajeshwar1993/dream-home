import { notFound } from 'next/navigation'
import { getPropertyById } from '@/data/mockProperty'
import PropertyPageClient from './PropertyPageClient'

interface PropertyPageProps {
  params: Promise<{
    id: string
  }>
}

export default async function PropertyPage({ params }: PropertyPageProps) {
  const resolvedParams = await params
  const property = getPropertyById(resolvedParams.id)

  if (!property) {
    notFound()
  }

  return <PropertyPageClient property={property} />
}

// Generate metadata for SEO
export async function generateMetadata({ params }: PropertyPageProps) {
  const resolvedParams = await params
  const property = getPropertyById(resolvedParams.id)

  if (!property) {
    return {
      title: 'Property Not Found',
    }
  }

  return {
    title: `${property.title} - Dream Home`,
    description: property.description,
    openGraph: {
      title: property.title,
      description: property.description,
      images: property.images.map(img => ({
        url: img.url,
        alt: img.alt,
      })),
    },
  }
}