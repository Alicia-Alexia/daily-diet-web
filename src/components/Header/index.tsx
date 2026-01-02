import { useEffect, useState } from "react";
import { HeaderContainer, HeaderContent, LogoutButton, UserInfo } from "./styles";
import { api } from "../../lib/axios";
import { toast } from "sonner";

interface User {
  name: string;
  email: string;
}

export function Header() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    async function loadUserData() {
      try {
        const response = await api.get('/users/me');
        setUser(response.data.user);
      } catch (error) {
        console.error(error)
        toast.error("Erro ao carregar usuário ou não logado" );
      }
    }
    loadUserData();
  }, []);

  async function handleLogout() {
    try {
      await api.post('/users/logout');
      toast.info("Você saiu da aplicação.");
      window.location.href = '/login'; 
    } catch  {
      toast.error("Erro ao sair", );
    }
  }

  return (
    <HeaderContainer>
      <HeaderContent>
        <h2 style={{ color: '#FFF', fontWeight: 'bold' }}>
        Daily Diet
        </h2>

        {user && (
          <UserInfo>
            <span>
              Olá, <strong>{user.name}</strong>
            </span>
            
            <LogoutButton onClick={handleLogout}>
              Sair
            </LogoutButton>
          </UserInfo>
        )}
      </HeaderContent>
    </HeaderContainer>
  )
}