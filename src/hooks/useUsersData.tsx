import { getCandidates } from "@/actions/get-candidates";
import { mocks, type User } from "@/mocks/mock";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";

export interface filtersProps {
  role: string;
  onlyMigrants: boolean;
  onlyWithRFC: boolean;
  minExperience: number;
  sortByDate: string;

}

type StatusType = 'loading' | 'error' | 'success';

export const useUsersData = () => {
  
      // const [status, setStatus] = useState<'loading' | 'error' | 'success'>('loading');
      // const [users, setUsers] = useState<User[]>([])
      // const [errorMessage, setErrorMessage] = useState<string | null >(null);
    
      const [filters, setFilters] = useState<filtersProps>({
        role: 'all',
        onlyMigrants: false,
        onlyWithRFC: false,
        minExperience: 0,
        sortByDate: 'recent'
      });

      
      
    
      const uniqueRoles = useMemo(() => {
        return ['all', ...new Set(mocks.map(user => user.role))];
      }, [mocks]);
    

      const {data, error, isLoading, isError} = useQuery({
        queryKey: ['candidates', filters],
        queryFn: () => getCandidates(filters)
      })

      

      const candidates: User[] = data?.candidates ?? [];

      // const uniqueRoles = useMemo(() => {
      //   return ['all', ...new Set(candidates.map(c => c.role))]
      // }, [])

      
    
      const resetFilters = () => {
        setFilters({
          role: 'all',
          onlyMigrants: false,
          onlyWithRFC: false,
          minExperience: 0,
          sortByDate: 'recent'
        })
      }
    
      // useEffect(() => {
      //   setTimeout(() => {
      //   try{
    
      //       // throw new Error("Error inesperado al obtener datos");
            
      //       setUsers(data);
      //       setStatus("success");
      //     }catch (error: any) {
      //       setStatus('error');
      //       setErrorMessage(error.message)
      //     }
      //   }, 800)
      // }, [])

  return {
    status: isLoading? 'loading': isError ? 'error' : 'success' as StatusType,

    error,
    filters,
    uniqueRoles,
    candidates,
    
    setFilters,
    resetFilters
    

  }
}