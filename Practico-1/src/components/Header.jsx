import LogoAnimado from "./LogoAnimado";

function Header(){
    return(
        <header className="bg-gray-900 border-b border-gray-700 shadow-lg">
            <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
                <h1 className="text-2xl font-bold text-indigo-400 flex flex-row items-center gap-2">
                    <LogoAnimado/> Sprint 1 React con Tailwind CSS
                </h1>
                <nav className="bg-gray-800">
                    <div className="max-w-6xl mx-auto px-6 py-2 flex space-x-4">
                        <a href="#" className="text-gray-300 hover:text-indigo-400 transition-colors duration-200">
                            Inicio
                        </a>
                        <a href="#" className="text-gray-300 hover:text-indigo-400 transition-colors duration-200">
                            Acerca de
                        </a>
                        <a href="#" className="text-gray-300 hover:text-indigo-400 transition-colors duration-200">
                            Contacto
                        </a>
                    </div>
                </nav>
            </div>
        </header>
    );
}

export default Header;