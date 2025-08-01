import React, { useState, useEffect } from 'react';

const App = () => {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState('');
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');

  // Load todos from localStorage on component mount
  useEffect(() => {
    const savedTodos = JSON.parse(localStorage.getItem('todos') || '[]');
    setTodos(savedTodos);
  }, []);

  // Save todos to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (newTodo.trim()) {
      setTodos([...todos, { id: Date.now(), text: newTodo.trim(), completed: false }]);
      setNewTodo('');
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleMessageSubmit = () => {
    if (message.trim()) {
      alert(`Message sent: ${message}`);
      setMessage('');
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: 'Arial, sans-serif',
      padding: '20px'
    }}>
      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
        backgroundColor: 'white',
        borderRadius: '12px',
        padding: '30px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
      }}>
        {/* Header */}
        <header style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 style={{
            color: '#333',
            fontSize: '2.5rem',
            margin: '0 0 10px 0',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            🚀 My Awesome React App
          </h1>
          <p style={{ color: '#666', fontSize: '1.1rem', margin: '0' }}>
            Deployed on Vercel with ❤️
          </p>
        </header>

        {/* Counter Section */}
        <section style={{
          backgroundColor: '#f8f9fa',
          padding: '25px',
          borderRadius: '8px',
          marginBottom: '30px',
          textAlign: 'center'
        }}>
          <h2 style={{ color: '#333', marginBottom: '20px' }}>🔢 Counter Demo</h2>
          <div style={{
            fontSize: '3rem',
            fontWeight: 'bold',
            color: '#667eea',
            marginBottom: '20px'
          }}>
            {count}
          </div>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => setCount(count - 1)}
              style={{
                backgroundColor: '#dc3545',
                color: 'white',
                border: 'none',
                padding: '12px 24px',
                borderRadius: '6px',
                fontSize: '1.1rem',
                cursor: 'pointer',
                transition: 'transform 0.2s'
              }}
              onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
            >
              ➖ Decrease
            </button>
            <button
              onClick={() => setCount(0)}
              style={{
                backgroundColor: '#6c757d',
                color: 'white',
                border: 'none',
                padding: '12px 24px',
                borderRadius: '6px',
                fontSize: '1.1rem',
                cursor: 'pointer',
                transition: 'transform 0.2s'
              }}
              onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
            >
              🔄 Reset
            </button>
            <button
              onClick={() => setCount(count + 1)}
              style={{
                backgroundColor: '#28a745',
                color: 'white',
                border: 'none',
                padding: '12px 24px',
                borderRadius: '6px',
                fontSize: '1.1rem',
                cursor: 'pointer',
                transition: 'transform 0.2s'
              }}
              onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
            >
              ➕ Increase
            </button>
          </div>
        </section>

        {/* Todo List Section */}
        <section style={{
          backgroundColor: '#f8f9fa',
          padding: '25px',
          borderRadius: '8px',
          marginBottom: '30px'
        }}>
          <h2 style={{ color: '#333', marginBottom: '20px' }}>📝 Simple Todo List</h2>
          
          <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
            <input
              type="text"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTodo()}
              placeholder="Add a new todo..."
              style={{
                flex: '1',
                minWidth: '200px',
                padding: '12px',
                border: '2px solid #ddd',
                borderRadius: '6px',
                fontSize: '1rem'
              }}
            />
            <button
              onClick={addTodo}
              style={{
                backgroundColor: '#667eea',
                color: 'white',
                border: 'none',
                padding: '12px 20px',
                borderRadius: '6px',
                fontSize: '1rem',
                cursor: 'pointer',
                transition: 'background-color 0.2s'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = '#5a6fd8'}
              onMouseOut={(e) => e.target.style.backgroundColor = '#667eea'}
            >
              ➕ Add
            </button>
          </div>

          <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
            {todos.length === 0 ? (
              <p style={{ textAlign: 'center', color: '#666', fontStyle: 'italic' }}>
                No todos yet. Add one above! ☝️
              </p>
            ) : (
              todos.map(todo => (
                <div
                  key={todo.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '12px',
                    backgroundColor: todo.completed ? '#d4edda' : 'white',
                    border: '1px solid #ddd',
                    borderRadius: '6px',
                    marginBottom: '8px'
                  }}
                >
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                    style={{ transform: 'scale(1.2)' }}
                  />
                  <span style={{
                    flex: '1',
                    textDecoration: todo.completed ? 'line-through' : 'none',
                    color: todo.completed ? '#666' : '#333'
                  }}>
                    {todo.text}
                  </span>
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    style={{
                      backgroundColor: '#dc3545',
                      color: 'white',
                      border: 'none',
                      padding: '6px 12px',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '0.9rem'
                    }}
                  >
                    🗑️ Delete
                  </button>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Message Section */}
        <section style={{
          backgroundColor: '#f8f9fa',
          padding: '25px',
          borderRadius: '8px',
          marginBottom: '30px'
        }}>
          <h2 style={{ color: '#333', marginBottom: '20px' }}>💬 Send a Message</h2>
          <div>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your message here..."
              rows="4"
              style={{
                width: '100%',
                padding: '12px',
                border: '2px solid #ddd',
                borderRadius: '6px',
                fontSize: '1rem',
                marginBottom: '15px',
                resize: 'vertical',
                boxSizing: 'border-box'
              }}
            />
            <button
              onClick={handleMessageSubmit}
              style={{
                backgroundColor: '#764ba2',
                color: 'white',
                border: 'none',
                padding: '12px 24px',
                borderRadius: '6px',
                fontSize: '1.1rem',
                cursor: 'pointer',
                transition: 'background-color 0.2s'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = '#6a4190'}
              onMouseOut={(e) => e.target.style.backgroundColor = '#764ba2'}
            >
              📤 Send Message
            </button>
          </div>
        </section>

        {/* App Info */}
        <section style={{
          textAlign: 'center',
          padding: '20px',
          backgroundColor: '#e9ecef',
          borderRadius: '8px'
        }}>
          <h3 style={{ color: '#333', marginBottom: '15px' }}>🛠️ About This App</h3>
          <p style={{ color: '#666', lineHeight: '1.6', margin: '0' }}>
            This is a minimal React application featuring a counter, todo list, and contact form. 
            It demonstrates basic React concepts like state management, event handling, and localStorage. 
            Perfect for learning and as a starting point for bigger projects!
          </p>
          <div style={{ marginTop: '15px' }}>
            <span style={{
              backgroundColor: '#667eea',
              color: 'white',
              padding: '6px 12px',
              borderRadius: '20px',
              fontSize: '0.9rem',
              margin: '0 5px'
            }}>
              React
            </span>
            <span style={{
              backgroundColor: '#764ba2',
              color: 'white',
              padding: '6px 12px',
              borderRadius: '20px',
              fontSize: '0.9rem',
              margin: '0 5px'
            }}>
              Vercel
            </span>
            <span style={{
              backgroundColor: '#28a745',
              color: 'white',
              padding: '6px 12px',
              borderRadius: '20px',
              fontSize: '0.9rem',
              margin: '0 5px'
            }}>
              Responsive
            </span>
          </div>
        </section>
      </div>
    </div>
  );
};

export default App;