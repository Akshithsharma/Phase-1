

import axios from "axios";

// Base URL is handled by the proxy in package.json
const API = "/user";

// Register User
const registerUser = async (userData) => {
  return await axios.post(`${API}/register`, userData);
};

// Login User
const loginUser = async (userData) => {
  return await axios.post(`${API}/login`, userData);
};

// Export as object
const AuthServices = {
  registerUser,
  loginUser,
};

export default AuthServices;
