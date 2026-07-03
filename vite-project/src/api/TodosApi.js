
import axios from "axios";

export const getTodos = async () => {
  const response = await axios.get("https://dummyjson.com/todos");
  return response.data;
};


export const addTodo = async (todo) => {
  const response = await axios.post(
    "https://dummyjson.com/todos/add",
    {
      todo,
      completed: false,
      userId: 1,
    }
  );

  return response.data;
};


export const userToggleTodoApi = async (id, isCompleted) => {
  const response = await axios.patch(
    `https://dummyjson.com/todos/${id}`,
    {
      completed: isCompleted
    }
  );
  
  return response.data; 
};


export const userDeleteTodo = async (id) => {
  const response = await axios.delete(
    `https://dummyjson.com/todos/${id}`
  );

  return response.data;
};