import './App.css'
import Header from './components/Header'
import Footer from './components/footer'
import Peliculas from './components/Peliculas'

function App() {

  return (
    <>
    <div className="min-h-screen flex flex-col bg-gray-950 text-gray-200">

      <Header />

      <Peliculas/>

      <Footer />

    </div>
    </>
  )
}

export default App
