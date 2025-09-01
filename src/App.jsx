import{ BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from './routes/Home'
import Error from './routes/Error'
import Cliente from './routes/Cliente'
import Produto from './routes/Produto'
import ListaProduto from './routes/ListaProdutos'
import Nav from './components/Nav'
import Footer from './components/Footer'

function App() {


  return (
    // Habilita a navegação por rotas da aplicação
    <BrowserRouter>
    <Nav/>
    <main>
      {/* Gerencia a exibição dos componentes com base na URL */}
      <Routes>
          {/* Rota para chamar a página Error */}
          <Route path="*" element={<Error/>}/>

          {/* Rota para chamar a página Home */}
        <Route path="/" element={<Home/>}/>

          {/* Rota para chamar a página Cliente */}
        <Route path="/cliente" element={<Cliente/>}/>

          {/* Rota para chamar a página Produto */}
        <Route path="/produto" element={<Produto/>}/>

          {/* Rota para chamara editação produto */}
        <Route path="/editarproduto/:id" element={<Produto/>}/>

          {/* Rota para chamar a página Listar Produto */}
        <Route path="/listaProduto" element={<ListaProduto/>}/>

      </Routes>   
    </main>
    <Footer/>
    </BrowserRouter>
  )
}

export default App
