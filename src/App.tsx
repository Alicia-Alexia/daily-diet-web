import { BrowserRouter, Route, Routes } from "react-router-dom"
import { ThemeProvider } from 'styled-components' 
import { defaultTheme } from './styles/themes/default' 
import { GlobalStyle } from "./styles/global"
import { Login } from "./pages/Login"
import { Dashboard } from "./pages/Dashboard" 
import { MealsProvider } from "./contexts/MealsContext"
import { Toaster } from 'sonner'

export function App() {
  return (
    <BrowserRouter>
      <ThemeProvider theme={defaultTheme}>
      <MealsProvider> 
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Dashboard />} />
        </Routes>
        <Toaster richColors position="top-right" />
      </MealsProvider>
      <GlobalStyle />
      </ThemeProvider>
    </BrowserRouter>  
  )
}