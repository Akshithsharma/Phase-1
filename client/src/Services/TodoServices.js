
import axios from "axios";

const user = JSON.parse(localStorage.getItem("todoapp"));
if (user?.token) {
  axios.defaults.headers.common["Authorization"] = `Bearer ${user.token}`;
}

// NO NEED TO ADD /api/v1 here again
const createTodo = (data) => axios.post("/todo/create", data);
const getAllTodo = (id) => axios.get(`/todo/getAll/${id}`);
const updateTodo = (id, data) => axios.patch(`/todo/update/${id}`, data);
const deleteTodo = (id) => axios.delete(`/todo/delete/${id}`);

const TodoServices = {
  createTodo,
  getAllTodo,
  updateTodo,
  deleteTodo,
};

export default TodoServices;
