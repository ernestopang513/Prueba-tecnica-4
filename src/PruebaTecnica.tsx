import { FilterSideBar } from "./components/candidates/FilterSidebar";
import { CandidatesGrid } from "./components/candidates/CandidatesGrid";
import { useUsersData } from "./hooks/useUsersData";


export interface filtersProps {
  role: string;
  onlyMigrants: boolean;
  onlyWithRFC: boolean;
  minExperience: number;
  sortByDate: string;

}

export const PruebaTecnica = () => {

  const {error, candidates, resetFilters, status, uniqueRoles, filters, setFilters} = useUsersData()

  

  return (


    <div className="flex gap-5  bg-gray-50 h-screen">

      <FilterSideBar
        filters={filters}
        resetFilters={resetFilters}
        setFilters={setFilters}
        uniqueRoles={uniqueRoles}
      />


      <CandidatesGrid
        errorMessage={error?.message}
        filteredData={candidates}
        status={status}

      />


    </div>
  )
}