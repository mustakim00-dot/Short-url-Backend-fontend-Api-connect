import axios from "axios";


export const api = axios.create({
  baseURL: "http://localhost:7000/api/url/",
  //headers: { accept: "application/json", "content-type": "application/json" },
  timeout: 10000,
});

console.log(api);
