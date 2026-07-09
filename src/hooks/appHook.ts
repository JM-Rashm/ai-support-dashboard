import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../store';

export const useAppDispatch = () => useDispatch<AppDispatch>();

export function useAppSelector<Selected>(selector: (state: RootState) => Selected): Selected {
  return useSelector(selector);
}