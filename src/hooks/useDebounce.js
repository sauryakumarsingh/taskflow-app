import { useState, useEffect } from "react";

// Delays updating a value until user stops typing for `delay` ms
// Classic interview hook — used in search inputs
export function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer); // cleanup on every keystroke
  }, [value, delay]);

  return debounced;
}
