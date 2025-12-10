import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { PruebaTecnica } from "./PruebaTecnica";

export const PruebaApp = () => {

    const queryClient = new QueryClient();




  return (

    <QueryClientProvider client = {queryClient}>

      <PruebaTecnica/>

    </QueryClientProvider>
  )
}