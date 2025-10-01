import axios from "axios";

const instace = axios.create({
  baseURL: "http://192.168.1.14:3000/api",
  withCredentials: true,
});

export default instace;
