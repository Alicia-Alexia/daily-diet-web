import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useNavigate } from "react-router-dom"
import { api } from "../../lib/axios"
import { LoginContainer, LoginForm } from "./styles"

// 1. Schema de validação
const loginFormSchema = z.object({
  name: z.string().min(3, "O nome precisa ter pelo menos 3 letras"),
  email: z.string().email("Digite um e-mail válido"),
})

type LoginFormInputs = z.infer<typeof loginFormSchema>

export function Login() {
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<LoginFormInputs>({
    resolver: zodResolver(loginFormSchema),
  })

  // 2. Função de envio
  async function handleLogin(data: LoginFormInputs) {
    try {
      await api.post('/users', {
        name: data.name,
        email: data.email,
      })
      navigate('/') 
    } catch (error) {
      alert('Erro ao fazer login. Verifique se o backend está rodando!')
      console.error(error)
    }
  }

  return (
    <LoginContainer>
      <LoginForm onSubmit={handleSubmit(handleLogin)}>
        <h1>Acessar Daily Diet</h1>

        <input 
          placeholder="Seu nome" 
          {...register('name')} 
          required 
        />
        
        <input 
          type="email" 
          placeholder="Seu e-mail" 
          {...register('email')} 
          required 
        />

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Carregando...' : 'Entrar'}
        </button>
      </LoginForm>
    </LoginContainer>
  )
}