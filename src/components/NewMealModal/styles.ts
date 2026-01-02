import styled from "styled-components";
import * as Dialog from "@radix-ui/react-dialog";

export const Overlay = styled(Dialog.Overlay)`
  position: fixed;
  width: 100vw;
  height: 100vh;
  inset: 0;
  background: rgba(0, 0, 0, 0.75);
`;

export const Content = styled(Dialog.Content)`
  min-width: 32rem;
  border-radius: 6px;
  padding: 2.5rem 3rem;
  background: #202024;

  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  h2 {
    font-size: 1.5rem;
    color: #E1E1E6;
    margin-bottom: 2rem;
  }
`;

export const CloseButton = styled(Dialog.Close)`
  position: absolute;
  background: transparent;
  border: 0;
  top: 1.5rem;
  right: 1.5rem;
  line-height: 0;
  cursor: pointer;
  color: #7C7C8A;
`;

export const Form = styled.form`
  margin-top: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  input {
    border-radius: 6px;
    border: 0;
    background: #121214;
    color: #E1E1E6;
    padding: 1rem;

    &::placeholder {
      color: #7C7C8A;
    }
  }

  button[type="submit"] {
    height: 58px;
    border: 0;
    background: #00875F;
    color: #FFF;
    font-weight: bold;
    padding: 0 1.25rem;
    border-radius: 6px;
    margin-top: 1.5rem;
    cursor: pointer;

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    &:not(:disabled):hover {
      background: #015F43;
      transition: background-color 0.2s;
    }
  }
`;

export const TransactionType = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-top: 0.5rem;
`;

interface TransactionTypeButtonProps {
  variant: 'yes' | 'no';
  isSelected: boolean;
}

export const TransactionTypeButton = styled.button<TransactionTypeButtonProps>`
  background: #29292E;
  padding: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  border-radius: 6px;
  cursor: pointer;
  border: 0;
  color: #E1E1E6;

  background-color: ${props => props.isSelected 
    ? (props.variant === 'yes' ? '#E5F3EF' : '#F4E6E7') 
    : '#29292E'};
    
  color: ${props => props.isSelected ? '#000' : '#E1E1E6'};
  
  border: 1px solid ${props => props.isSelected 
    ? (props.variant === 'yes' ? '#00875F' : '#AB222E') 
    : 'transparent'};

  &:hover {
    background-color: ${props => !props.isSelected && '#323238'};
  }
`
export const Label = styled.label`
  font-size: 0.875rem;
  color: #C4C4CC;
  margin-bottom: 0.5rem;
  display: block; 
`;

