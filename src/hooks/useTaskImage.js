import { useState, useEffect } from 'react'
import { tasksApi } from '../api/tasks'

/**
 * Hook to fetch authenticated task images
 * The backend requires Bearer token for image endpoints,
 * so we fetch images as blobs with proper authentication
 */
export function useTaskImage(taskId, hasImage) {
  const [imageUrl, setImageUrl] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!taskId || !hasImage) {
      setImageUrl(null)
      return
    }

    let objectUrl = null

    const fetchImage = async () => {
      setLoading(true)
      setError(null)

      try {
        objectUrl = await tasksApi.getImage(taskId)
        setImageUrl(objectUrl)
      } catch (err) {
        console.error('Failed to load task image:', err)
        setError(err)
        setImageUrl(null)
      } finally {
        setLoading(false)
      }
    }

    fetchImage()

    // Cleanup: revoke object URL when component unmounts
    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl)
      }
    }
  }, [taskId, hasImage])

  return { imageUrl, loading, error }
}

