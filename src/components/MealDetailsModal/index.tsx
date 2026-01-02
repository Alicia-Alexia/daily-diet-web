import * as Dialog from "@radix-ui/react-dialog";
import { PencilSimpleLine, Trash, X } from "phosphor-react";
import { Actions, CloseButton, Content, DeleteButton, DietTag, EditButton, MealDescription, Overlay } from "./styles";
import { useMeals } from "../../contexts/MealsContext";
import { format } from "date-fns";
import { toast } from "sonner";

interface MealDetailsModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onEdit: () => void;
  meal: {
    id: string;
    name: string;
    description: string;
    date: number | string;
    is_on_diet: number | boolean;
  } | null;
}

export function MealDetailsModal({ isOpen, onOpenChange, meal, onEdit }: MealDetailsModalProps) {
  const { deleteMeal } = useMeals(); 

  if (!meal) return null;

  const isOnDietBoolean = Boolean(meal.is_on_diet);
  const formattedDate = format(new Date(Number(meal.date)), "dd/MM/yyyy 'às' HH:mm")

  async function handleDeleteMeal() {
    const confirm = window.confirm("Deseja realmente apagar esta refeição?");
    
    
    if (confirm) {
      try {
        await deleteMeal(meal!.id); 
        toast.info("Refeição apagada com sucesso!");
        onOpenChange(false);
      } catch (error) {
        console.error(error);
        toast.error("Erro ao apagar refeição.");
      }
    }
  }

  return (
    <Dialog.Root open={isOpen} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Overlay />
        <Content>
          <CloseButton><X size={24} /></CloseButton>
          <h2>{meal.name}</h2>
          <MealDescription>
            <p>{meal.description}</p>
            <div>
              <h3>Data e hora</h3>
              <p>{formattedDate}</p>
            </div>
            <DietTag isOnDiet={isOnDietBoolean}>
              <span />
              <p>{isOnDietBoolean ? "dentro da dieta" : "fora da dieta"}</p>
            </DietTag>
          </MealDescription>
          <Actions>
            <EditButton onClick={onEdit}>
              <PencilSimpleLine size={18} /> Editar refeição
            </EditButton>
            <DeleteButton onClick={handleDeleteMeal}>
              <Trash size={18} /> Excluir refeição
            </DeleteButton>
          </Actions>
        </Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}