import api from "./api";
import axios from "axios";

const login = async (payload) => {
  try {
    const res = await axios.post(api("auth/login"), payload);
    console.log("Login Response:", res.data);
    return res.data;
  } catch (error) {
    console.error(
      "Login Error:",
      error.response?.data || error.message
    );
    throw error;
  }
};

const signup = async (payload) => {
  try {
    const res = await axios.post(api("auth/signup"), payload);
    console.log("Signup Response:", res.data);
    return res.data;
  } catch (error) {
    console.error(
      "Signup Error:",
      error.response?.data || error.message
    );
    throw error;
  }
};

export { login, signup };