import type { User } from "@/mocks/mock";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card"
import { formatDate } from "@/helper/formatDate";
import { Spinner } from "../ui/spinner";

interface Props {
    errorMessage?: string;
    filteredData: User[];
    status: 'loading' | 'error' | 'success'

}

export const CandidatesGrid = ({errorMessage, filteredData, status}: Props) => {
  return (
      <main className="flex-1 bg-gray-50 p-6 overflow-y-auto">

        <h2 className="text-2xl font-semibold font-montserrat mb-4" >Candidatos</h2>

        {status === 'loading' && <div className="flex justify-center items-center h-full"><Spinner className="size-8"/></div>}

        {status === 'error' &&  

        <div className="p-4 text-red-500 font-semibold">
         {errorMessage ?? 'Error inesperado' } 
        </div>}

        { 
          (filteredData.length === 0) && (status !== 'loading') && (status !== 'error') ? (
            <div className="text-center py-12 text-gray-500" >
              No se encontraron condidatos con los filtros seleccionados.
            </div>
          ) :
            (
              <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-2 gap-4">
                {

                  filteredData.map(user => (

                    <Card key={user.id} className="p-4 font-montserrat">
                      <CardHeader>
                        <CardTitle>{user.name}</CardTitle>
                        <CardDescription className="font-thin">{user.role}</CardDescription>
                      </CardHeader>
                      <CardContent className="flex flex-col gap-5">
                        <div className="flex justify-between rounded-2xl p-2 bg-[#F0EEF9]">
                          <p className="font-bold" >Años de experiencia:</p>
                          <p>{user.experienceYears} años</p>
                        </div>
                        <div className="flex justify-between rounded-2xl p-2 bg-[#F0EEF9]">
                          <p className="font-bold text-right truncate max-w-[140px]">Email:</p>
                          <p>{user.email}</p>
                        </div>
                        <div className="flex justify-between rounded-2xl p-2 bg-[#F0EEF9]">
                          <p className="font-bold">RFC:</p>
                          <p>{user.hasRFC ? "Registrado" : "Pendiente"}</p>
                        </div>
                        <div className="flex justify-between rounded-2xl p-2 bg-[#F0EEF9]">
                          <p className="font-bold">Migrante:</p>
                          <p>{user.isMigrant ? "Migrante" : "Residente"}</p>
                        </div>
                      </CardContent>
                      <CardFooter className="font-thin" >
                        <p>Afiliado el dia: {formatDate(user.createdAt)}</p>
                      </CardFooter>
                    </Card>

                  ))
                }
              </div>

            )
        }
      </main>
  )
}