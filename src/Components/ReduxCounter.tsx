// Counter.tsx
import { useAppDispatch, useAppSelector } from '../Store/hooks/useAppDispatch';
import { increment } from '../Store/counterSlice';

export const ReduxCounter = () => {
  const count = useAppSelector((state) => state);
  const dispatch = useAppDispatch();

  return (
    <div>
      <h1></h1>
      <button onClick={() => dispatch(increment())}>+1</button>
    </div>
  );
};
