import './App.css'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './components/Home'
import PageList from './components/PageList'
import PageArticle from './components/PageArticle'

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pageList" element={<PageList />} />
        <Route path="/pageArticle/:id" element={<PageArticle />} />
      </Routes>
    </div>
  )
}

export default App
