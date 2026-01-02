import * as Dialog from "@radix-ui/react-dialog";
import { X } from "phosphor-react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { CloseButton, Content, Form, Label, Overlay, TransactionType, TransactionTypeButton } from "./styles";
import { useMeals } from "../../contexts/MealsContext";

const newMealFormSchema = z.object({
  name: z.string().min(1, "Informe o nome"),
  description: z.string().min(1, "Informe a descrição"),
  isOnDiet: z.boolean(),
  date: z.string(),
})

type NewMealFormInputs = z.infer<typeof newMealFormSchema>

interface NewMealModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function NewMealModal({ isOpen, onOpenChange }: NewMealModalProps) {
  const { createMeal } = useMeals();

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { isSubmitting }
  } = useForm<NewMealFormInputs>({
    resolver: zodResolver(newMealFormSchema),
    defaultValues: {
      isOnDiet: true,
    }
  })

  async function handleCreateNewMeal(data: NewMealFormInputs) {
    try {
      const dateAsTimestamp = new Date(data.date).getTime()
      await createMeal({
        name: data.name,
        description: data.description,
        isOnDiet: data.isOnDiet,
        date: dateAsTimestamp,
      })

      reset();
      onOpenChange(false);
    } catch (error) {
      console.error(error);
      alert('Erro ao criar refeição');
    }
  }

  return (
    <Dialog.Root open={isOpen} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Overlay />
        <Content>
          <Dialog.Title>Nova Refeição</Dialog.Title>
          <CloseButton>
            <X size={24} />
          </CloseButton>

          <Form onSubmit={handleSubmit(handleCreateNewMeal)}>
            <Label>Nome</Label>
            <input type="text" placeholder="Nome" required {...register('name')} />
            
            <Label>Descrição</Label>
            <input type="text" placeholder="Descrição" required {...register('description')} />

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
                      >
                        Sim
                      </TransactionTypeButton>

                      <TransactionTypeButton 
                        type="button" 
                        variant="no"
                        isSelected={field.value === false}
                        onClick={() => field.onChange(false)}
                      >
                        Não
                      </TransactionTypeButton>
                    </TransactionType>
                  )
                }}
              />
            </div>

            <button type="submit" disabled={isSubmitting}>
              Cadastrar
            </button>
          </Form>
        </Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}