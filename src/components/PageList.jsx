import { Link } from 'react-router-dom'
function PageList() {
  const articles = [
    { id: 1, title: 'Article 1' },
    { id: 2, title: 'Article 2' },
    { id: 3, title: 'Article 3' },
  ]
  return (
    <div className="list">
      <h1>List Articles</h1>
      <ul className="artList">
        {articles.map((article) => (
          <li key={article.id}>
            <Link className="art" to={`/pageArticle/${article.id}`}>
              {article.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
export default PageList
