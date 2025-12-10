import { candidatesApi } from "@/api/candidates-api";
import type { filtersProps } from "@/PruebaTecnica";



export const getCandidates = async(filters: filtersProps) => {

    const params = new URLSearchParams({
        role:filters.role,
        onlyMigrants: String(filters.onlyMigrants),
        onlyWithRFC: String(filters.onlyWithRFC),
        minExperience: String(filters.minExperience),
        sortByDate: filters.sortByDate,
    });

    try {
        const {data} = await candidatesApi.get(`/candidates?${params.toString()}`)
    
        return data
        
    } catch (error) {
        console.log(error);
        return error;
    }

}