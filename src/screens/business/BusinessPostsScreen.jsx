import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import api from '../../services/api'

export default function BusinessPostsScreen() {
  const { id } = useParams()
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api.business.getBusinessPosts(id)
      .then((r) => setPosts(r?.data || []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="spinner" />
  if (error) return <div className="error-box">{error}</div>

  return (
    <div className="screen">
      <h1>Business posters</h1>
      <div className="grid">
        {posts.map((p) => (
          <Link key={p.id} to={`/poster/${p.id}`} className="tile" state={{ poster: p }}>
            <img src={p.image || p.thumb} alt={p.title || 'Poster'} />
            <strong>{p.title || `Poster ${p.id}`}</strong>
          </Link>
        ))}
        {posts.length === 0 && <div className="empty">No posters</div>}
      </div>
    </div>
  )
}
