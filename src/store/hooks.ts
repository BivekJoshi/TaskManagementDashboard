import { useDispatch, useSelector } from 'react-redux'

import type { AppDispatch, RootState } from './index'

/** Pre-typed hooks so features never re-annotate `RootState` at the call site. */
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()
