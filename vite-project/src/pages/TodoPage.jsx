import React, { useEffect, useState } from "react";
import TodoCard from "../components/TodoCard";
import { getTodos } from "../api/TodosApi";

const TodoPage = () => {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    const fetchTodos = async () => {
      const data = await getTodos();
      setTodos(data.todos);
    };

    fetchTodos();
  }, []);

  return (
    <TodoCard
      todos={todos}
      setTodos={setTodos}
    />
  );
};

export default TodoPage;