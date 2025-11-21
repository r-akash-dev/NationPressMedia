// hooks.ts
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../Store';
import type { TypedUseSelectorHook } from 'react-redux'; 

// ✅ Custom typed useDispatch
export const useAppDispatch: () => AppDispatch = useDispatch;

// ✅ Custom typed useSelector
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
