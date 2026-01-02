import { useEffect, useState } from "react";
import Chart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";
import { useTheme } from "styled-components";

import { api } from "../../lib/axios";
import { useMeals } from "../../contexts/MealsContext";
import { PercentageCard, StatCard, StatisticsContainer, SummaryContainer } from "./styles";

interface Metrics {
  totalMeals: number;
  totalMealsOnDiet: number;
  totalMealsOffDiet: number;
  bestOnDietSequence: number;
}

export function Summary() {
  const { meals } = useMeals();
  const theme = useTheme();
  const [metrics, setMetrics] = useState<Metrics>({
    totalMeals: 0,
    totalMealsOnDiet: 0,
    totalMealsOffDiet: 0,
    bestOnDietSequence: 0
  });

  useEffect(() => {
    async function fetchMetrics() {
      try {
        const response = await api.get<Metrics>('/meals/metrics');
        setMetrics(response.data);
      } catch (error) {
        console.error("Erro ao carregar métricas:", error);
      }
    }

    fetchMetrics();
  }, [meals.length]);

  const percentage = metrics.totalMeals > 0 
    ? ((metrics.totalMealsOnDiet / metrics.totalMeals) * 100).toFixed(2) 
    : "0.00";
  
  const isHealthy = Number(percentage) >= 50;

  // Configuração do Gráfico
  const chartOptions: ApexOptions = {
    labels: ['Dentro da Dieta', 'Fora da Dieta'],
    colors: [theme['green-300'], theme['red-500']], 
    legend: { show: false },
    dataLabels: { enabled: false },
    tooltip: { enabled: true },
    stroke: {
      show: true,
      width: 2,
      colors: [isHealthy ? theme['green-700'] : theme['red-700']] 
    },
    plotOptions: {
      pie: {
        donut: {
          size: '65%',
          labels: { show: false }
        }
      }
    }
  };

  const chartSeries = [metrics.totalMealsOnDiet, metrics.totalMealsOffDiet];

  return (
    <SummaryContainer>
      <PercentageCard variant={isHealthy ? 'green' : 'red'}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>{percentage}%</h1>
          <p>das refeições dentro da dieta</p>
        </div>

        <div style={{ width: '140px', height: '140px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {metrics.totalMeals > 0 ? (
            <Chart 
              options={chartOptions} 
              series={chartSeries} 
              type="donut" 
              width={140} 
            />
          ) : (
             <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: theme['gray-500'], opacity: 0.1 }} />
          )}
        </div>
      </PercentageCard>

      <StatisticsContainer>
        <StatCard>
          <strong>{metrics.bestOnDietSequence}</strong>
          <span>melhor sequência de pratos dentro da dieta</span>
        </StatCard>

        <StatCard>
          <strong>{metrics.totalMeals}</strong>
          <span>refeições registradas</span>
        </StatCard>

        <StatCard backgroundColor="#E5F3EF"> 
          <strong style={{ color: '#121214' }}>{metrics.totalMealsOnDiet}</strong>
          <span style={{ color: '#323238' }}>refeições dentro da dieta</span>
        </StatCard>

        <StatCard backgroundColor="#F4E6E7">
          <strong style={{ color: '#121214' }}>{metrics.totalMealsOffDiet}</strong>
          <span style={{ color: '#323238' }}>refeições fora da dieta</span>
        </StatCard>
      </StatisticsContainer>
    </SummaryContainer>
  )
}