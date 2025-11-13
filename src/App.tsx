import './App.css'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Product from './pages/Products'
import About from './pages/About'
import Contact from './pages/Contact'
import Header from './components/Header'
import Footer from './components/Footer'

function ContentWrapper(){
  useLocation() 
  return(
    <div>
      <Routes>
        <Route path='/' element={<Home/>}/> {/* path='/' так ставит стр по умолчанию*/}
        <Route path='/product' element={<Product/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
      </Routes>
    </div>
  )
}


function App() {
  return(
    <BrowserRouter>
      <Header/>
      <ContentWrapper/>
      <Footer/>
    </BrowserRouter>
  )
}


export default App
