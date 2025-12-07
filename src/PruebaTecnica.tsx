import { useEffect, useMemo, useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./components/ui/card"
import { formatDate } from "./helper/formatDate"
import { data, type User } from "./mocks/mock"
import { Select, SelectContent, SelectItem, SelectTrigger } from "./components/ui/select";
import { SelectValue } from "@radix-ui/react-select";
import { Checkbox } from "./components/ui/checkbox";
import { Label } from "./components/ui/label";
import { Input } from "./components/ui/input";


export interface filtersProps {
  role: string;
  onlyMigrants: boolean;
  onlyWithRFC: boolean;
  minExperience: number;
  sortByDate: string;

}

export const PruebaTecnica = () => {

  const [status, setStatus] = useState<'loading' | 'error' | 'success'>('loading');
  const [users, setUsers] = useState<User[]>([])
  const [errorMessage, setErrorMessage] = useState<string | null >(null);

  const [filters, setFilters] = useState<filtersProps>({
    role: 'all',
    onlyMigrants: false,
    onlyWithRFC: false,
    minExperience: 0,
    sortByDate: 'recent'
  })

  const uniqueRoles = useMemo(() => {
    return ['all', ...new Set(users.map(user => user.role))];
  }, [users]);

  const filteredData = useMemo(() => {

    let result = [...users];

    if (filters.role !== 'all') {
      result = result.filter(user => user.role === filters.role);
    }

    if (filters.onlyMigrants) {
      result = result.filter(user => user.isMigrant);
    }

    if (filters.onlyWithRFC) {
      result = result.filter(user => user.hasRFC);
    }

    if (filters.minExperience > 0) {
      result = result.filter(user => user.experienceYears >= filters.minExperience);
    }

    result.sort((a, b) => {
      const date1 = new Date(a.createdAt).getTime();
      const date2 = new Date(b.createdAt).getTime()
      return filters.sortByDate === 'recent'
        ? date2 - date1
        : date1 - date2
    })

    return result;
  }, [filters, users])

  const resetFilters = () => {
    setFilters({
      role: 'all',
      onlyMigrants: false,
      onlyWithRFC: false,
      minExperience: 0,
      sortByDate: 'recent'
    })
  }

  useEffect(() => {
    setTimeout(() => {
    try{

        // throw new Error("Error inesperado al obtener datos");

        setUsers(data);
        setStatus("success");
      }catch (error: any) {
        setStatus('error');
        setErrorMessage(error.message)
      }
    }, 800)
  }, [])

 

  // if (status === 'error') {
  //   return (
  //     <div className="p-4 text-red-500 font-semibold">
  //       {errorMessage ?? 'Error inesperado' } 
  //     </div>
  //   )
  // }

  return (
    <div className="flex gap-5  bg-gray-50 h-screen">


      <aside className="w-80 p-5 shadow-md bg-white overflow-y-auto">

        <div className="flex justify-between items-center mb-5">
          <h3 className="text-xl font-semibold" >Filtros</h3>
          <button
            className="text-sm text-blue-600 hover:text-blue-800"
            onClick={resetFilters}
          >
            Limpiar
          </button>
        </div>


        <div
          className="flex flex-col gap-5"
        >

          <div className="space-y-2">

            <Label>Rol</Label>

            <Select
              value={filters.role}
              onValueChange={(value) => setFilters({ ...filters, role: value })}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Selecciona un rol" />
              </SelectTrigger>

              <SelectContent>
                {
                  uniqueRoles.map(role => (
                    <SelectItem key={role} value={role} >
                      {role === 'all' ? 'Todos los roles' : role}
                    </SelectItem>
                  ))
                }
              </SelectContent>


            </Select>

          </div>

          <div className="flex items-center gap-6">
            <Checkbox
              id="migrant"
              checked={filters.onlyMigrants}
              onCheckedChange={(checked) => setFilters({ ...filters, onlyMigrants: checked === true })}
            />
            <Label htmlFor="migrant" className="cursor-pointer" >Solo migrantes</Label>
          </div>

          <div className="flex items-center gap-6">
            <Checkbox
              id="rfc"
              checked={filters.onlyWithRFC}
              onCheckedChange={(checked) =>
                setFilters({ ...filters, onlyWithRFC: checked === true })
              }
            />
            <Label htmlFor="rfc" className="cursor-pointer">
              Solo con RFC
            </Label>
          </div>

          <div className="space-y-2">
            <Label htmlFor="experience">
              Años mínimos de experiencia: {filters.minExperience}
            </Label>
            <Input
              id="experience"
              type="number"
              min="0"
              value={filters.minExperience}
              onChange={(e) =>
                setFilters({ ...filters, minExperience: parseInt(e.target.value) || 0 })
              }
            />
          </div>

          <div className="space-y-2">
            <Label>Ordenar por fecha</Label>
            <Select
              value={filters.sortByDate}
              onValueChange={(value) => setFilters({ ...filters, sortByDate: value })}
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recent">Más recientes</SelectItem>
                <SelectItem value="oldest">Más antiguos</SelectItem>
              </SelectContent>
            </Select>
          </div>

        </div>

      </aside>

      <main className="flex-1 bg-gray-50 p-6 overflow-y-auto">

        <h2 className="text-2xl font-semibold mb-4" >Candidatos</h2>

        {status === 'loading' && <div>Loading</div>}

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
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">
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

            )
        }
      </main>
    </div>
  )
}