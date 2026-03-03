import Register from './Componets/Register'
import './App.css'
import Login from './Componets/Login'
import { BrowserRouter,Routes,Route,} from 'react-router-dom'
import Home from './Componets/Home'

function App() {

  return (
    <>
      <BrowserRouter>
      <Routes>
          <Route path='/' element={<Login></Login>}></Route>
          <Route path='/Register' element={<Register></Register>}></Route>
          <Route path='/Home' element={<Home></Home>}></Route>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
