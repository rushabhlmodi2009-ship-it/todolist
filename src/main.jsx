import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Second from './Components/Second.jsx'
import Progress from './progressbar/Progress.jsx'
import Todo from './Component3/Todo.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Progress />
  </StrictMode>,
)
