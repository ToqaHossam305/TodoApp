import React, { useState } from 'react';
import { Plus, Trash2, CheckCircle2, Circle } from 'lucide-react';



import { addTodo, userDeleteTodo, userToggleTodoApi } from "../api/TodosApi";


const TodoCard = ({ todos, setTodos }) => {
  const [inputValue, setInputValue] = useState('');

  const handleAddTodo = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newTodo = await addTodo(inputValue);
    setTodos([newTodo, ...todos]);
    setInputValue("");
  };



  const deleteTodo = async (id) => {
    await userDeleteTodo(id);
    setTodos(todos.filter((todo) => todo.id !== id));
  };

const toggleTodo = async (id) => {
  const current = todos.find(t => t.id === id);
  const updated = await userToggleTodoApi(id, !current.completed);
  
  setTodos(todos.map(t => t.id === id ? updated : t));
};

  return (
    <div className="min-h-screen w-full bg-[#0a0a0a] flex items-center justify-center p-4 md:p-8 font-sans select-none antialiased">
      <div className="relative z-20 w-full max-w-[640px] bg-[#121212] rounded-[28px] border border-red-500/10 p-6 md:p-10 shadow-[0_0_40px_rgba(239,68,68,0.15)] hover:border-red-500/20 transition-all duration-500 flex flex-col min-h-[650px] max-h-[90vh]">
        
        <div className="text-left mb-8 border-b border-zinc-800/60 pb-5">
          <h1 className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-red-500 tracking-wider uppercase">
            Todo App
          </h1>
          <p className="text-xs md:text-sm font-medium text-zinc-500 mt-1 tracking-widest uppercase">
            Welcome back! 
          </p>
        </div>

        <form onSubmit={handleAddTodo} className="relative w-full mb-8 group">
          <input 
            type="text" 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Formulate a new objective..." 
            className="w-full bg-[#1a1a1a] border border-zinc-800 text-zinc-200 rounded-2xl pl-6 pr-16 py-4 text-sm md:text-base font-medium placeholder-zinc-600 focus:outline-none focus:border-red-500/50 focus:bg-[#1f1f1f] shadow-2xl transition-all duration-300 group-hover:border-zinc-700"
          />
          <button 
            type="submit"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-xl bg-gradient-to-br from-red-600 to-red-700 text-white flex items-center justify-center hover:from-red-500 hover:to-red-600 hover:shadow-[0_0_20px_rgba(239,68,68,0.4)] transition-all duration-300 active:scale-95"
          >
            <Plus size={20} className="stroke-[2.5]" />
          </button>
        </form>

        <div className="flex-1 overflow-y-auto pr-1 space-y-4 max-h-[420px] scrollbar-thin scrollbar-thumb-zinc-800">
         {todos.map((todo) => (
  <div 
    key={todo.id}
    className={`flex items-center justify-between p-4 md:p-5 rounded-2xl border transition-all duration-300 ${
      todo.completed 
        ? 'bg-[#141414]/50 border-zinc-900/50 opacity-40 line-through text-zinc-600 scale-[0.99]' 
        : 'bg-[#181818] border-zinc-800/80 text-zinc-300 hover:border-red-500/30 hover:bg-[#1e1e1e] hover:shadow-[0_4px_20px_rgba(0,0,0,0.4)]'
    }`}
  >
    <div className="flex items-center gap-4 flex-1 cursor-pointer" onClick={() => toggleTodo(todo.id)}>
      {todo.completed ? (
        <CheckCircle2 size={22} className="text-red-500 shrink-0 fill-red-950/30" />
      ) : (
        <Circle size={22} className="text-zinc-600 hover:text-red-500 shrink-0 transition-colors duration-200" />
      )}
      <span className="text-sm md:text-base font-medium break-all pr-3 tracking-wide">
        {todo.todo}
      </span>
    </div>

    <button 
      onClick={() => deleteTodo(todo.id)}
      className="text-zinc-600 hover:text-red-500 p-2 rounded-xl hover:bg-red-500/5 transition-all duration-200 shrink-0"
    >
      <Trash2 size={18} />
    </button>
  </div>
))}
        </div>

      </div>
    </div>
  );
};

export default TodoCard;