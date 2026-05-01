import { useState } from "react";

function App() {
    const [count, setCount] = useState(0);

    const handleIncrement = () => {
        setCount((prev) => prev + 1);
    };

    const handleDecrement = () => {
        setCount((prev) => prev - 1);
    };

    return (
        <div>
            <h1>Counter App</h1>

            {/* IMPORTANT: Exact format required for tests */}
            <p>Count: {count}</p>

            {/* IMPORTANT: Button text must match EXACTLY */}
            <button onClick={handleIncrement}>Increment</button>
            <button onClick={handleDecrement}>Decrement</button>
        </div>
    );
}

export default App;