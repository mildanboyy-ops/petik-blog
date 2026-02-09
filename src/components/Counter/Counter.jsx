import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>{count}</p>
      <button
        onClick={() => setCount(count - 1)}
        style={{ backgroundColor: "red", color: "white" }}
      >
        Kurang
      </button>
      <button
        onClick={() => setCount(count + 1)}
        style={{ backgroundColor: "green", color: "white" }}
      >
        Tambah
      </button>
    </div>
  );
};

export default Counter;
