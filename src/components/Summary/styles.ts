import styled, { css } from "styled-components";

export const SummaryContainer = styled.section`
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 1.5rem;
  margin-top: -5rem;
`;

interface PercentageCardProps {
  variant?: 'green' | 'red';
}

export const PercentageCard = styled.div<PercentageCardProps>`
  grid-column: 1 / -1;
  padding: 2rem;
  border-radius: 8px;
  
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2rem; 


  ${props => props.variant === 'green' && css`
    background-color: ${props.theme['green-700']}; 
  `}
  
  ${props => props.variant === 'red' && css`
    background-color: ${props.theme['red-700']};
  `}
  
  ${props => !props.variant && css`
    background-color: ${props.theme['gray-600']};
  `}

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1.5rem;
  }
`;

export const StatisticsContainer = styled.section`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
  margin-top: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

interface StatCardProps {
  backgroundColor?: string;
}

export const StatCard = styled.div<StatCardProps>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 1.5rem;
  border-radius: 8px;
  text-align: center;

  background-color: ${props => props.backgroundColor ? props.backgroundColor : props.theme['gray-600']};

  strong {
    display: block;
    font-size: 1.5rem;
    font-weight: bold;
    color: ${props => props.theme['gray-100']};
  }

  span {
    font-size: 0.875rem;
    color: ${props => props.theme['gray-300']};
  }
`;