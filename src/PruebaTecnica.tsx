import { useEffect, useMemo, useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./components/ui/card"
import { formatDate } from "./helper/formatDate"
import { data, type User } from "./mocks/mock"
import { FilterSideBar } from "./components/candidates/FilterSidebar";
import { CandidatesGrid } from "./components/candidates/CandidatesGrid";
// import { Select, SelectContent, SelectItem, SelectTrigger } from "./components/ui/select";
// import { SelectValue } from "@radix-ui/react-select";
// import { Checkbox } from "./components/ui/checkbox";
// import { Label } from "./components/ui/label";
// import { Input } from "./components/ui/input";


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


  return (
    <div className="flex gap-5  bg-gray-50 h-screen">




      <FilterSideBar
        filters={filters}
        resetFilters={resetFilters}
        setFilters={setFilters}
        uniqueRoles={uniqueRoles}
      />


      <CandidatesGrid
        errorMessage={errorMessage}
        filteredData={filteredData}

      />


    </div>
  )
}