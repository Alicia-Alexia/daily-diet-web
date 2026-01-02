import * as Dialog from "@radix-ui/react-dialog";
import { X } from "phosphor-react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { CloseButton, Content, Form, Label, Overlay, TransactionType, TransactionTypeButton } from "./styles";
import { useEffect } from "react";
import { useMeals } from "../../contexts/MealsContext";
import { format } from "date-fns";
import { toast } from "sonner";

const editMealFormSchema = z.object({
  name: z.string().min(1, "Informe o nome"),
  description: z.string().min(1, "Informe a descrição"),
  isOnDiet: z.boolean(),
  date: z.string(), 
})

type EditMealFormInputs = z.infer<typeof editMealFormSchema>

interface EditMealModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  meal: {
    id: string;
    name: string;
    description: string;
    date: number | string; 
    is_on_diet: number | boolean;
  } | null;
}

export function EditMealModal({ isOpen, onOpenChange, meal }: EditMealModalProps) {
  const { editMeal } = useMeals();

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { isSubmitting }
  } = useForm<EditMealFormInputs>({
    resolver: zodResolver(editMealFormSchema),
  })

  // 1. Carregar os dados iniciais no formulário
  useEffect(() => {
    if (meal) {
      const dateObj = new Date(Number(meal.date));       
      const formattedDate = format(dateObj, "yyyy-MM-dd'T'HH:mm");

      reset({
        name: meal.name,
        description: meal.description,
        isOnDiet: Boolean(meal.is_on_diet), 
        date: formattedDate
      })
    }
  }, [meal, reset])

  // 2. Função de salvar corrigida
  async function handleEditMeal(data: EditMealFormInputs) {
    if (!meal) return;

    try {
      const dateAsTimestamp = new Date(data.date).getTime();
      await editMeal(meal.id, {
        name: data.name,
        description: data.description,
        isOnDiet: data.isOnDiet,
        date: dateAsTimestamp, 
      })

      toast.info('Refeição atualizada!');
      onOpenChange(false);
    } catch (error) {
      console.error(error);
      toast.error('Erro ao atualizar refeição');
    }
  }

  return (
    <Dialog.Root open={isOpen} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Overlay />
        <Content>
          <Dialog.Title>Editar Refeição</Dialog.Title>
          <CloseButton><X size={24} /></CloseButton>

          <Form onSubmit={handleSubmit(handleEditMeal)}>
            <Label>Nome</Label>
            <input type="text" required {...register('name')} />
            
            <Label>Descrição</Label>
            <input type="text" required {...register('description')} />

            <Label>Data e Hora</Label>
            <input type="datetime-local" required {...register('date')} />

            <div style={{ marginTop: '1rem' }}>
              <Label>Está dentro da dieta?</Label>
              <Controller 
                control={control}
                name="isOnDiet"
                render={({ field }) => {
                  return (
                    <TransactionType>
                      <TransactionTypeButton 
                        type="button" 
                        variant="yes"
                        isSelected={field.value === true}
                        onClick={() => field.onChange(true)}
                      >Sim</TransactionTypeButton>

                      <TransactionTypeButton 
                        type="button" 
                        variant="no"
                        isSelected={field.value === false}
                        onClick={() => field.onChange(false)}
                      >Não</TransactionTypeButton>
                    </TransactionType>
                  )
                }}
              />
            </div>

            <button type="submit" disabled={isSubmitting}>Salvar alterações</button>
          </Form>
        </Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}