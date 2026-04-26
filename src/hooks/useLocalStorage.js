import { useState, useEffect } from "react";

// Generic hook — reads/writes any value to localStorage with JSON serialization
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      console.error("localStorage write failed");
    }
  }, [key, value]);

  return [value, setValue];
}
