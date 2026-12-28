import React, {useState} from 'react';
import CounterButton from './CounterButton';

function Counter3() {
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

    // Method 1: Function that accepts differenet amounts
    const handleChangeBy = (amount) => {
        setCount(prevCount => prevCount + amount);
    }

    // Method 2: Higher Order Function approach
    const createChangeHandler = (amount) => {
        return () => {
            setCount(prevCount => prevCount + amount);
        };
    };

    return (
        <div style={{ textAlign: 'center', padding: '20px' }}>
            <h1>Counter: {count}</h1>
            <div style={{ fontSize: '2rem', margin: '20px', color: count < 0 ? 'red' : 'black', marginBottom: '10px' }}>
                Count : {count}
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '10px' }}>
                <CounterButton onButtonClick={() => handleIncrement()}
                    color="lightgreen">
                    Increment By +1
                </CounterButton>
                <CounterButton onButtonClick={() => handleChangeBy(5)}
                    color="lightcoral">
                    Increment By +5
                </CounterButton>
                <CounterButton onButtonClick={() => handleChangeBy(10)}
                    color="lightblue">
                    Increment By +10
                </CounterButton>
                <CounterButton onButtonClick={() => handleDecrement()}
                    color="black">
                    Decrement By -1
                </CounterButton>
                <CounterButton onButtonClick={() => handleChangeBy(-25)}
                    color="lightpink">
                    Decrement By -25
                </CounterButton>
                <CounterButton onButtonClick={() => {handleReset()}}
                    color="lightgrey">
                    Reset
                </CounterButton>

                <CounterButton onButtonClick={createChangeHandler(25)}
                    color="purple">
                    Increment By +25 (HOF)
                </CounterButton>
            </div>
        </div>
    );
}

export default Counter3;