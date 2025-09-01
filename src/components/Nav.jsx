import { Link } from "react-router-dom"
import logo from '../assets/icone.png'


const Nav = () => {
  return (
    <header className="bg-gray-800 text-white p-4">
      <nav className="container mx-auto flex justify-between items-center">
        <img src={logo} alt="logo"/>
        <ul className="flex space-x-4">
          {/* Chamando o componente Home pela rota */}
          <li>
            <Link to="/" className="hover:text-green-300 font-bold transition-colors uppercase duration-300" >Home</Link>
          </li>

            {/* Chamando o componente Produto pela rota */}
           <li>
            <Link to="/Listaproduto" className="hover:text-green-300 font-bold transition-colors uppercase duration-300">Lista Produtos</Link>
          </li>

          <li>
            <Link to="/cliente" className="hover:text-green-300 font-bold transition-colors uppercase duration-300">Clientes</Link>
          </li>

           <li>
            <Link to="/produto" className="hover:text-green-300 font-bold transition-colors uppercase duration-300">Cadastrar Produto</Link>
          </li>





        </ul>


      </nav>
    </header>
  )
}

export default Nav
