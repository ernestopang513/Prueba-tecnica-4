import type { filtersProps } from "@/PruebaTecnica"
import { Label } from "../ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { Input } from "../ui/input"
import { Checkbox } from "../ui/checkbox"
import type { Dispatch, SetStateAction } from "react"

interface Props {
    resetFilters: () => void,
    filters: filtersProps,
    setFilters: Dispatch<SetStateAction<filtersProps>>;
    uniqueRoles: string[]
}

export const FilterSideBar = ({resetFilters, filters, setFilters, uniqueRoles}: Props) => {
  return (
     <aside className="w-80 p-5 shadow-md bg-white overflow-y-auto">

        <div className="flex justify-between items-center mb-5">
          <h3 className="text-xl font-semibold" >Filtros</h3>
          <button
            className="text-sm text-blue-600 hover:text-blue-800 hover:underline"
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
  )
}