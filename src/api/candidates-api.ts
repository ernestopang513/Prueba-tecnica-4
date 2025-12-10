import axios from "axios";


const candidateApi = axios.create({
    baseURL: "http://localhost:3000/api"
})


export {candidateApi};