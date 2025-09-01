# Algoritmo do Projeto

1- criar a pasta
2- abrir a pasta no vscode
3-criar o projeto react + vite
4-instalar as dependências node_modules
5-limpar o projeto
6- iniciar o git init
7-executar o projeto
8-criar as pastas components e routes
9-criar os componentes dentro das respecitivas pastas
10-criar a estutrutura do código de cada componente com "rafce"
11-instalar as dependências para o uso do projeto
    " 
    npm install json-server
    npm install react-hook-form
    npm install react-icons
    npm install react-router-dom

    "
12-Preparar as rotas no componente App.jsx

13-instalando a dependência do tailwindcss

1º npm install tailwindcss @tailwindcss/vite

2º 
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})

3º importar no index.css : @import "tailwindcss";

