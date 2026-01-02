import { MagnifyingGlass } from "phosphor-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMeals } from "../../contexts/MealsContext";
import { SearchButton, SearchFormContainer, SearchInput } from "./styles"; 

const searchFormSchema = z.object({
  query: z.string(),
});

type SearchFormInputs = z.infer<typeof searchFormSchema>;

export function SearchForm() {
  const { fetchMeals } = useMeals();

  const { register, handleSubmit, formState: { isSubmitting } } = useForm<SearchFormInputs>({
    resolver: zodResolver(searchFormSchema),
  });

  async function handleSearchMeals(data: SearchFormInputs) {
    await fetchMeals(data.query);
  }

  return (
    <SearchFormContainer onSubmit={handleSubmit(handleSearchMeals)}>
      <SearchInput 
        type="text" 
        placeholder="Busque uma refeição" 
        {...register('query')}
      />

      <SearchButton type="submit" disabled={isSubmitting}>
        <MagnifyingGlass size={20} />
        Buscar
      </SearchButton>
    </SearchFormContainer>
  );
}