import React, { useEffect, useState } from 'react';
import './Todos.css';

const Todos = () => {
  const [catchVal, setCatchVal] = useState('');
  const [tasklist, setTasklist] = useState(() => {
    const todoitem = localStorage.getItem("All Todos");
    return todoitem ? JSON.parse(todoitem) : [];
  });

  const [isEdit, setIsEdit] = useState(false);
  const [editTaskIndex, setEditTaskIndex] = useState(null);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("All Todos", JSON.stringify(tasklist));
  }, [tasklist]);

  const addTodos = (e) => {
    e.preventDefault();
    if (catchVal.trim() === "") {
      alert("Please add a task");
      return;
    }

    if (isEdit) {
      const updateList = tasklist.map((item, i) => 
        i === editTaskIndex ? { ...item, task: catchVal } : item
      );
      setTasklist(updateList);
      setIsEdit(false);
      setEditTaskIndex(null);
    } else {
      const newTask = {
        id: Date.now().toString(),
        task: catchVal,
        status: "pending"
      };
      setTasklist([newTask, ...tasklist]);
    }

    setCatchVal('');
  };

  const deleteTask = (item) => {
    const confirmDelete = window.confirm(`Are you sure you want to delete this task: ${item.task}?`);
    if (confirmDelete) {
      const updateList = tasklist.filter((task) => task.id !== item.id);
      setTasklist(updateList);
    }
  };

  const editTask = (index) => {
    setIsEdit(true);
    setCatchVal(tasklist[index].task);
    setEditTaskIndex(index);
  };

  const toggleStatus = (id) => {
    const updatedList = tasklist.map(item =>
      item.id === id
        ? { ...item, status: item.status === 'pending' ? 'complete' : 'pending' }
        : item
    );
    setTasklist(updatedList);
  };

  const filteredList = tasklist.filter(item => {
    if (filter === 'complete') return item.status === 'complete';
    if (filter === 'pending') return item.status === 'pending';
    return true;
  });

  return (
    <div className="container">
      <form onSubmit={addTodos}>
        <input
          type="text"
          value={catchVal}
          onChange={(e) => setCatchVal(e.target.value)}
        />
        <button type="submit">{isEdit ? 'Update Task' : 'Add Task'}</button>
      </form>

      <div className="TaskStatus">
        <button onClick={() => setFilter('all')}>All Tasks</button>
        <button onClick={() => setFilter('complete')}>Complete Tasks</button>
        <button onClick={() => setFilter('pending')}>Pending Tasks</button>
      </div>

      <div className="TodosContainer">
        {filteredList.length > 0 ? (
          filteredList.map((item, index) => (
            <div className="Tasks" key={item.id}>
              <div>
                <input
                  type="checkbox"
                  checked={item.status === 'complete'}
                  onChange={() => toggleStatus(item.id)}
                />
              </div>
              <div className="Todos">
                <span style={{ textDecoration: item.status === 'complete' ? 'line-through' : 'none' }}>
                  {item.task}
                </span>
                <div className="btn">
                  <button className="Edit" onClick={() => editTask(index)}>Edit</button>
                  <button className="Delete" onClick={() => deleteTask(item)}>Delete</button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p>
            {filter === 'complete' && 'There are no completed tasks'}
            {filter === 'pending' && 'There are no pending tasks'}
            {filter === 'all' && 'There are no tasks'}
          </p>
        )}
      </div>

      <div className="counter">
        {filter === 'all' && <span>All Tasks = {filteredList.length}</span>}
        {filter === 'complete' && <span>Completed Tasks = {filteredList.length}</span>}
        {filter === 'pending' && <span>Pending Tasks = {filteredList.length}</span>}
      </div>
    </div>
  );
};

export default Todos;
