"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Home() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    console.log("Current count:", count);
  }, [count]);
  
  const [fruits, setFruits] = useState(["Apple", "Banana", "Mango"]);
  const [newFruit, setNewFruit] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const savedFruits = localStorage.getItem("fruits");
    if (savedFruits) {
      setFruits(JSON.parse(savedFruits));
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem("fruits", JSON.stringify(fruits));
  }, [fruits, loaded]);


  function CounterButton({ label, onClick }) {
    return <button onClick={onClick}>{label}</button>;
  }

  function increase() {
    setCount(count + 1);
  }

  function decrease() {
    setCount(count - 1);
  }

  function reset() {
    setCount(0);
  }


  return (
    <div>
      <Link href="/about">Go to About</Link>
      <h1>Count: {count}</h1>
      <input
        value={newFruit}
        onChange={(e) => setNewFruit(e.target.value)}
        placeholder="Add a fruit"
      />
      <button
        onClick={() => {
          setFruits([...fruits, newFruit]);
          setNewFruit("");
        }}
      >
        Add
      </button>
      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit}
          <button onClick={() => {
            setFruits(fruits.filter((_, i) => i !== index));
          }}
          >Delete</button></li>
        ))}
      </ul>
      <p>
        {count >0 ? "Positive" : count < 0 ? "Negative" : "Zero"}
      </p>
      <CounterButton label="Increase" onClick={increase} />
      <CounterButton label="Decrease" onClick={decrease} />
      <CounterButton label="Reset" onClick={reset} />
    
    </div>
  );
}