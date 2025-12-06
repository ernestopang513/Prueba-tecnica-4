import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./components/ui/card"
import { formatDate } from "./helper/formatDate"
import { data } from "./mocks/mock"

export const PruebaTecnica = () => {
  return (
    <div className="flex gap-5  bg-gray-50 h-screen">


      <aside className="w-64 p-5 shadow-md bg-white overflow-y-auto">
        <h3 className="text-xl font-semibold mb-5" >Filtros</h3>
      </aside>

      <main className="flex-1 bg-gray-50 p-6 overflow-y-auto">

        <h2 className="text-2xl font-semibold mb-4" >Candidatos</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">


          {
            data.map(user => (

              <Card className="p-4 font-montserrat">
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
                    <p className="font-bold">Email:</p>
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
      </main>
    </div>
  )
}