import { useParams, useNavigate } from 'react-router-dom'
function PageArticle() {
  const { id } = useParams()
  const navigate = useNavigate()
  const articles = [
    { id: 1, title: 'Article 1' },
    { id: 2, title: 'Article 2' },
    { id: 3, title: 'Article 3' },
  ]
  const article = articles.find((a) => a.id === Number(id))
  if (!article) return <h2>The article is missing</h2>
  return (
    <div className="artBox">
      <h1>Article: {id}</h1>
      <p>Contect of the article: {id} ...</p>
      <p>Currenty path: /articles/{id}</p>
      <button onClick={() => navigate(-1)}>Back</button>
    </div>
  )
}
export default PageArticle
