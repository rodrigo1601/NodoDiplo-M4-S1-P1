import './App.css'
import Header from './components/Header'
import Footer from './components/footer'

function App() {

  return (
    <>
    <div className="min-h-screen flex flex-col bg-gray-950 text-gray-200">

      <Header />

      <main className="grow flex items-center justify-center px-6">
        <div className="bg-gray-900 p-10 rounded-2xl shadow-xl max-w-xl text-center border border-gray-700">
          
          <h2 className="text-3xl font-bold text-indigo-400 mb-4">
            Bienvenido a mi aplicación
          </h2>

          <p className="text-gray-300 text-lg">
            Ejemplo sencillo de una aplicación React usando <span className="text-indigo-400 font-semibold"> Tailwind CSS</span>.
          </p>

        </div>
      </main>

      <Footer />

    </div>
    </>
  )
}

export default App
