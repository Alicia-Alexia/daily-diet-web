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
  padding: 2.5rem;
  background: #202024;

  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  h2 {
    font-size: 1.5rem;
    color: #E1E1E6;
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

export const MealDescription = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  div {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;

    h3 {
      font-size: 0.875rem;
      color: #E1E1E6;
    }

    p {
      color: #C4C4CC;
      font-size: 1rem;
    }
  }
`;

export const DietTag = styled.div<{ isOnDiet: boolean }>`
  width: fit-content;
  padding: 0.5rem 1rem;
  border-radius: 1000px;
  background: #333333;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  span {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background-color: ${props => props.isOnDiet ? '#00875F' : '#AB222E'};
  }

  p {
    font-size: 0.875rem;
    color: #E1E1E6;
  }
`;

export const Actions = styled.div`
  display: flex;
  gap: 0.75rem;
  margin-top: 1rem;

  button {
    flex: 1;
    padding: 1rem;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
    font-weight: bold;
    cursor: pointer;
    border: 0;
  }
`;

export const DeleteButton = styled.button`
  background: transparent;
  border: 1px solid #121214 !important;
  color: #E1E1E6;

  &:hover {
    background: #121214;
    transition: background-color 0.2s;
  }
`;

export const EditButton = styled.button`
  background: #00875F;
  color: #FFF;

  &:hover {
    background: #015F43;
    transition: background-color 0.2s;
  }
`;