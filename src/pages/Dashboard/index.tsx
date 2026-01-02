import { useState, useEffect } from "react";
import { format } from "date-fns";
import { Plus } from "phosphor-react";

import { Header } from "../../components/Header";
import { Summary } from "../../components/Summary";
import { SearchForm } from "../../components/SearchForm";
import { MealDetailsModal } from "../../components/MealDetailsModal";
import { EditMealModal } from "../../components/EditMealModal";
import { NewMealModal } from "../../components/NewMealModal";
import { useMeals } from "../../contexts/MealsContext";

import { 
  DashboardContainer, 
  MealsList, 
  NewMealButton, 
  StatusIndicator,
  SearchContainer,
  MealItem, 
  Separator,
  MealContent 
} from "./styles";

interface Meal {
  id: string;
  name: string;
  description: string;
  date: number | string;
  is_on_diet: number | boolean;
}

export function Dashboard() {
  const { meals, fetchMeals } = useMeals();

  const [selectedMeal, setSelectedMeal] = useState<Meal | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isNewMealOpen, setIsNewMealOpen] = useState(false);

  function handleOpenMealDetails(meal: Meal) {
    setSelectedMeal(meal);
    setIsDetailsOpen(true);
  }

  function handleEditMeal() {
    setIsDetailsOpen(false); 
    setIsEditOpen(true);    
  }

  useEffect(() => {
    fetchMeals();
  }, [fetchMeals]);

  return (
    <div>
      <Header />
      
      <DashboardContainer>
        <Summary />

        <div style={{ marginTop: '1rem', marginBottom: '1rem' }}> 
          <h2 style={{ fontSize: '1.50rem', color: '#E1E1E6', marginBottom: '1rem' }}>Refeições</h2>
          
          <SearchContainer>
            <div style={{ flex: 1 }}>
              <SearchForm />
            </div>

            <NewMealButton onClick={() => setIsNewMealOpen(true)}>
              <Plus size={20} />
              Nova refeição
            </NewMealButton>
          </SearchContainer>
        </div>

        <MealsList>
          {meals.map(meal => {
            const isOnDietBoolean = Boolean(meal.is_on_diet)
            
            return (
              <MealItem 
                key={meal.id} 
                onClick={() => handleOpenMealDetails(meal)}
              >
                <MealContent>
                  <span style={{ fontWeight: 'bold', fontSize: '0.875rem' }}>
                    {format(new Date(Number(meal.date)), "HH:mm")}
                  </span>
                  
                  <Separator /> 
                  
                  <span style={{ color: '#E1E1E6', fontSize: '1rem' }}>
                    {meal.name}
                  </span>
                </MealContent>

                <StatusIndicator isOnDiet={isOnDietBoolean} /> 
              </MealItem>
            )
          })}
          
          {meals.length === 0 && (
            <p style={{ textAlign: 'center', color: '#7C7C8A', marginTop: '2rem' }}>
              Nenhuma refeição encontrada.
            </p>
          )}
        </MealsList>

        <MealDetailsModal 
          isOpen={isDetailsOpen}
          onOpenChange={setIsDetailsOpen}
          meal={selectedMeal}
          onEdit={handleEditMeal}
        />

        <EditMealModal 
          isOpen={isEditOpen}
          onOpenChange={setIsEditOpen}
          meal={selectedMeal} 
        />

        <NewMealModal 
          isOpen={isNewMealOpen}
          onOpenChange={setIsNewMealOpen}
        />

      </DashboardContainer>
    </div>
  )
}