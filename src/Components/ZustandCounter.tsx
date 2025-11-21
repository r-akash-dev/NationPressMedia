// Counter.tsx
import { useCounterStore } from "../Store/useZustandCounter";

export const Counter = () => {
  const { count, increment, reset } = useCounterStore();

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={increment}>+1</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
};
