import { actionTypes } from './actions'

export interface ExampleState {
  thingsDone: number
}

const initialState: ExampleState = {
  thingsDone: 0,
}

export const reducer = (state: ExampleState = initialState, action) => {
  switch (action.type) {
    case actionTypes.DoTheThing:
      return {
        ...state,
        thingsDone: state.thingsDone + 1
      }

    default:
      return state
  }
}
