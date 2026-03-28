import axios from "axios";

// configure base URL if needed
axios.defaults.withCredentials = true; // send cookies (session)

export default axios;
