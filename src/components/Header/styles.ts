import styled from "styled-components";

export const HeaderContainer = styled.header`
  background: #202024;
  padding: 2.5rem 0 7.5rem;
`;

export const HeaderContent = styled.div`
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 1.5rem;

  display: flex;
  justify-content: space-between; 
  align-items: center;
`;

export const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem; 

  span {
    color: #e1e1e6;
    font-size: 1rem;
    display: block;
    line-height: 1.6;
  }

  strong {
    color: #00B37E;
    margin-left: 0.25rem; 
  }
`;

export const LogoutButton = styled.button`
  height: 38px; /* Altura fixa para ficar elegante */
  border: 1px solid #F75A68; 
  background: transparent;
  color: #F75A68;
  font-weight: bold;
  padding: 0 1.25rem;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #F75A68;
    color: #FFFFFF;
  }
`;