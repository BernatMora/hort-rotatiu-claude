import { combineReducers } from 'redux'
import { reducer as example } from './example/reducer'

export const rootReducer = combineReducers({
  example,
})

export type RootState = ReturnType<typeof rootReducer>
