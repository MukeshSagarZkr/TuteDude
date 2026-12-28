import React, {useState} from 'react';
import CounterButton from './CounterButton';

function Counter() {
    // state to store our current count
    const [count, setCount] = useState(0);

    // event handler to increment counter
    const handleIncrement = () => {
        setCount(count + 1);
    }

    // event handler to decrement counter
    const handleDecrement = () => {
        setCount(count - 1);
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

                <CounterButton onButtonClick={handleIncrement} color="green">
                    + Increment
                </CounterButton>
                <CounterButton onButtonClick={handleDecrement} color="red">
                    - Decrement
                </CounterButton>
                <CounterButton onButtonClick={handleReset} color="blue">
                    Reset
                </CounterButton>

                <CounterButton onButtonClick={() => setCount(100)} color="purple">
                    Set to 100
                </CounterButton>
                <CounterButton onButtonClick={() => setCount(prevCount => prevCount * 2)} color="orange">
                    Double Count
                </CounterButton>
            </div>
        </div>
    );
}

export default Counter;