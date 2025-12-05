import { data } from "./mocks/mock"

export const PruebaTecnica = () => {
  return (
    <div className="flex gap-5  bg-gray-50 h-screen">


      <aside className="w-64 p-5 shadow-md bg-white overflow-y-auto">
        <h3 className="text-xl font-semibold mb-5" >Filtros</h3>
      </aside>

      <main className="flex-1 bg-gray-50 p-6 overflow-y-auto">

        <h2 className="text-2xl font-semibold mb-4" >Usuarios</h2>

        {
          data.map(user => (
            <p>{user.name}</p>
          ))
        }
      </main>
    </div>
  )
}