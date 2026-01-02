import styled from "styled-components";

export const DashboardContainer = styled.main`
  max-width: 70rem;
  margin: 2rem auto;
  padding: 0 1.5rem;
`;

export const MealsList = styled.div`
  margin-top: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

export const SearchContainer = styled.div`
  margin-top: 2rem;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
    div { width: 100%; }
  }
`;

export const NewMealButton = styled.button`
  height: 54px;
  border: 0;
  background: ${props => props.theme['green-500']};
  color: ${props => props.theme.white};
  font-weight: bold;
  padding: 0 1.5rem;
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: background-color 0.2s;

  &:hover {
    background: ${props => props.theme['green-700']};
  }

  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const MealItem = styled.div`
  width: 100%;
  background-color: ${props => props.theme['gray-600']};
  border: 1px solid transparent;
  padding: 1.25rem;
  border-radius: 6px;
  cursor: pointer;

  display: flex;
  align-items: center;
  justify-content: space-between; 
  gap: 1rem;

  transition: border-color 0.2s;

  &:hover {
    border-color: ${props => props.theme['gray-300']};
  }
`;

export const MealContent = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem; 
  color: ${props => props.theme['gray-200']};
`;

export const Separator = styled.div`
  width: 1px;
  height: 14px; 
  background-color: ${props => props.theme['gray-400']};
`;

interface StatusProps {
  isOnDiet: boolean;
}

export const StatusIndicator = styled.span<StatusProps>`
  width: 14px; 
  height: 14px;
  border-radius: 50%;
  background-color: ${props => props.isOnDiet ? props.theme['green-300'] : props.theme['red-500']};
  display: block;
  flex-shrink: 0; 
`;