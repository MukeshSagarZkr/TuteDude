import React, {useState} from 'react';

function Counter2() {
    // state to store our current count
    const [count, setCount] = useState(0);

    // event handler to increment counter
    const handleIncrement = () => {
        setCount(prevCount => prevCount + 1);
    }

    // event handler to decrement counter
    const handleDecrement = () => {
        setCount(prevCount => prevCount - 1);
    }

    //event handler to reset counter
    const handleReset = () => {
        setCount(0);
    }

    return (
        <div style={{ textAlign: 'center', padding: '20px' }}>
            <h1>Counter: {count}</h1>
            <div style={{ marginBottom: '10px' }}>
                Count : {count}
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
                <button onClick={handleIncrement}>+ Increment</button>
                <button onClick={handleDecrement}>- Decrement</button>
                <button onClick={handleReset}>Reset</button>
            </div>
        </div>
    );
}

export default Counter2;