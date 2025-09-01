import Imagem from '../assets/Carro4.png'

const Home = () => {
  return (
   <section className="bg-gray-900 text-white min-h-screen flex flex-col md:flex-row items-center justify-center p-8">
     <div className="flex-1 flex-col items-center md:items-start text-center md:text-left mb-8">
      <p className="text-lg text-gray-400">Carros Animados</p>
      <h4 className="text-4xl sm:text-5xl md:text-6xl font-bold mt-2">
        Um Dev Guerreiro <br/> de Qualidade
      </h4>
      <button className="mt-8 p-4 bg-blue-600 text-white font-bold rounded-full shadow-lg hover:bg-blue-800 transition-colors duration-300">
        Participar
      </button>
     </div>
     <div className="flex-1 flex items-center justify-center relative">
      <img src={Imagem} alt="imagem" className="w-full max-w-sm md:max-w-md lg:max-w-lg relative z-10 rounded-lg"/>
      <div className="absolute inset-0 bg-white opacity-30 blur-3xl rounded-full z-0 " ></div>
     </div>
    </section>
  )
}

export default Home
