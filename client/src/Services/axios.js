import axios from 'axios';

const instance = axios.create({
  baseURL: 'http://localhost:8080/api/v1', // ✅ Updated to match backend port
});

export default instance;
