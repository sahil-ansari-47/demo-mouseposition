import React from 'react';

function App() {
  const [result, setResult] = React.useState(null); // null = not set yet
  const [input, setInput] = React.useState('');
  const [lastOp, setLastOp] = React.useState(null); // Store the last operation

  const handleOperation = (op) => {
    const numInput = parseFloat(input);
    if (isNaN(numInput)) return;

    setResult(prev => {
      if (prev === null) return numInput;
      switch (op) {
        case '+': return prev + numInput;
        case '-': return prev - numInput;
        case '*': return prev * numInput;
        case '/':
          if (numInput === 0) {
            alert("Cannot divide by zero");
            return prev;
          }
          return prev / numInput;
        default: return prev;
      }
    });

    setLastOp(op);      // 💾 Save the last operation
  };

  // 🔑 Handle Enter key to trigger the last operation
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && lastOp) {
      handleOperation(lastOp);
    }
  };

  return (
    <div style={{
      padding: '20px',
      backgroundColor: '#f0f0f0',
    }}>
      <h1>Simple Working Calculator</h1>
      <p>Result: {result !== null ? result : 0}</p>
      <input
        type="number"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown} // ⌨️ Listen for Enter
      />
      <br />
      <button onClick={() => handleOperation('+')}>Add</button>
      <button onClick={() => handleOperation('-')}>Subtract</button>
      <button onClick={() => handleOperation('*')}>Multiply</button>
      <button onClick={() => handleOperation('/')}>Divide</button>
      <br />
      <button onClick={() => setInput('')}>Reset Input</button>
      <button onClick={() => {
        setResult(null);
        setInput('');
        setLastOp(null);
      }}>Reset Result</button>
    </div>
  );
}

export default App;
