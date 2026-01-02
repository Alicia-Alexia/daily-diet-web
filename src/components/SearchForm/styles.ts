import styled from "styled-components";

export const SearchFormContainer = styled.form`
  display: flex;
  gap: 1rem;
  width: 100%;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const SearchInput = styled.input`
  flex: 1;
  border-radius: 6px;
  border: 0;
  background-color: ${props => props.theme['gray-700']};
  color: ${props => props.theme['gray-300']};
  padding: 1rem;
  height: 54px; 

  &::placeholder {
    color: ${props => props.theme['gray-500']};
  }
`;

export const SearchButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center; 
  gap: 0.75rem;
  
  border: 1px solid ${props => props.theme['green-300']}; 
  color: ${props => props.theme['green-300']}; 
  background: transparent;
  
  padding: 0 1.25rem;
  border-radius: 6px;
  height: 54px; 
  font-weight: bold;
  cursor: pointer;
  
  transition: all 0.2s; 

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  &:not(:disabled):hover {
    background: ${props => props.theme['green-500']}; 
    border-color: ${props => props.theme['green-500']};
    color: ${props => props.theme.white}; 
  }
`;