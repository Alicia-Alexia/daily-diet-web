import { createContext, type ReactNode, useEffect, useState, useContext, useCallback } from "react";
import { api } from "../lib/axios";
import { toast } from "sonner";

interface Meal {
  id: string;
  name: string;
  description: string;
  date: number | string;
  is_on_diet: number | boolean;
}

interface CreateMealInput {
  name: string;
  description: string;
  isOnDiet: boolean;
  date: number;
}

interface MealsContextType {
  meals: Meal[];
  fetchMeals: (query?: string) => Promise<void>;
  createMeal: (data: CreateMealInput) => Promise<void>;
  deleteMeal: (id: string) => Promise<void>;
  editMeal: (id: string, data: CreateMealInput) => Promise<void>;
}

const MealsContext = createContext({} as MealsContextType);

export function MealsProvider({ children }: { children: ReactNode }) {
  const [meals, setMeals] = useState<Meal[]>([]);
  const fetchMeals = useCallback(async(query?: string) => {
    try {
      const response = await api.get('/meals', {
        params: {
          q: query, 
        }
      });
      setMeals(response.data.meals || []);
    } catch (error) {
      console.error("Erro ao buscar refeições", error);
      toast.error("Erro ao buscar refeições");
    }
  }, []);

  const createMeal = useCallback(async (data: CreateMealInput) => {
    const { name, description, isOnDiet, date } = data;
    
    await api.post('/meals', {
      name,
      description,
      isOnDiet,
      date: new Date(date),
    });

    await fetchMeals();
    toast.success("Refeição criada com sucesso!");
  }, [fetchMeals]);

  const deleteMeal = useCallback(async (id: string) => {
    await api.delete(`/meals/${id}`);
    toast.error("Erro ao excluir refeição.");
    setMeals(state => state.filter(meal => meal.id !== id));
  }, []);

  const editMeal = useCallback(async (id: string, data: CreateMealInput) => {
    await api.put(`/meals/${id}`, {
      name: data.name,
      description: data.description,
      isOnDiet: data.isOnDiet,
      date: new Date(data.date),
    });

    await fetchMeals();
  }, [fetchMeals]);

  useEffect(() => {
    fetchMeals();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); 

  return (
    <MealsContext.Provider value={{ meals, fetchMeals, createMeal, deleteMeal, editMeal }}>
      {children}
    </MealsContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useMeals() {
  const context = useContext(MealsContext);
  return context;
}