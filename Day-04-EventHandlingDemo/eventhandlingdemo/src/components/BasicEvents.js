import React from 'react';

function BasicEvents() {
    const handleClick = () => {
        alert('Button clicked!');
    }

    const handleMouseEnter = () => {
        console.log('Mouse entered the button area.');
    }

    const handleMouseLeave = () => {
        console.log('Mouse left the button area.');
    }

    const handleInputChange = (event) => {
        console.log('Input changed:', event.target.value);
    }

    return (
        <div>
            <h1>Multiple Basic Events in React</h1>
            <button onClick={handleClick} 
                    onMouseEnter={handleMouseEnter} 
                    onMouseLeave={handleMouseLeave}>
                Hover and Click Me
            </button>
            <br/><br/>
            <input type="text" onChange={handleInputChange} 
                placeholder="Enter text and watch console for changes"
            />
        </div>
    );
}

export default BasicEvents;