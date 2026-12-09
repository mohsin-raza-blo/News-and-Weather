import axios from "axios";

const apiInstance = axios.create({
    baseURL: "https://newsapi.org/v2",
    setTimeout : 5000

})

export default apiInstance