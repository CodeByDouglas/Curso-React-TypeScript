'use client';
import { useState } from "react";

export default function Home() {
  const [count, setCount] = useState(0)
  return (
    <>
      <p> Hello World </p>

      <button onClick={() => setCount(count + 1)}>
        {count}
      </button>
    </>
  );
}
