import { useLocation, useParams } from 'react-router-dom'

export default function NewsDetailScreen() {
  const { id } = useParams()
  const location = useLocation()
  const news = location?.state?.news

  return (
    <div className="screen">
      <h1>{news?.title || `News ${id}`}</h1>
      <div className="card">
        {news?.image && <img src={news.image} alt={news.title} style={{ width: '100%', borderRadius: 12 }} />}
        <p style={{ marginTop: 12 }}>{news?.content || news?.description || ''}</p>
      </div>
    </div>
  )
}
