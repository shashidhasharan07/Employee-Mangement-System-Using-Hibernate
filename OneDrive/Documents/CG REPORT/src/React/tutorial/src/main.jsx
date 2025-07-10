import { Routes, Route } from 'react-router-dom'
import Welcome from './pages/Welcome'
import Java from './pages/Java'
import Python from './pages/Python'
import Golang from './pages/Golang'

function App() {
  
  return (
    <>
      <Routes>
          <Route path = '/' element = {<Welcome />} />
          <Route path = '/java' element = {<Java />} />
          <Route path = '/python' element = {<Python />} />
          <Route path = '/golang' element = {<Golang />} />
      </Routes>
    </>
  )
}

export default App