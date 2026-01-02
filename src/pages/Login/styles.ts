import styled from "styled-components";

export const LoginContainer = styled.main`
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #070707;
`;

export const LoginForm = styled.form`
  width: 100%;
  max-width: 400px;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  background-color: #202024;
  padding: 2.5rem;
  border-radius: 6px;

  h1 {
    color: #E1E1E6;
    margin-bottom: 1rem;
    text-align: center;
  }

  input {
    background-color: #121214;
    color: #E1E1E6;
    border: 0;
    padding: 1rem;
    border-radius: 6px;

    &::placeholder {
      color: #7C7C8A;
    }
  }

  button {
    background-color: #00875F;
    color: #FFF;
    border: 0;
    padding: 1rem;
    border-radius: 6px;
    font-weight: bold;
    font-size: 1.125rem;
    margin-top: 1rem;
    transition: background-color 0.2s;

    &:hover {
      background-color: #015F43;
    }
    
    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  }
`;