import axios from "axios";


const candidatesApi = axios.create({
    baseURL: "http://localhost:3000/api"
})


export {candidatesApi};