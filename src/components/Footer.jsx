import { FaInstagram } from "react-icons/fa"
import {FaFacebook} from 'react-icons/fa'

const Footer = () => {
  return (
   <footer className="bg-gray-800 text-white p-4 flex justify-around items-center">
    <h3 className="text-sm md:text-base">&copy; 2025- todos os direitos reservados</h3>
    <div className="text-2xl flex space-x-4 cursor-pointer">
      <FaFacebook className="hover:text-green-300"/>
      <FaInstagram className="hover:text-green-300"/>
    </div>
   </footer>
  )
}

export default Footer
