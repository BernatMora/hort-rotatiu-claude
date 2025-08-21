import { createSelector } from 'reselect'

import * as exampleSelectors from './example/selectors'
import { RootState } from './rootReducer'

// Utility to map root state to slice state before handing
// off to selectors for a given slice
const wrapWithRootSelector = (selectSlice, selectors) => {
  return Object.fromEntries(
    Object.entries(selectors)
      .map(([name, selector]) => [
        name,
        createSelector(
          selectSlice,
          selector
        ),
      ])
  )
}

const getExampleState = (state: RootState) => state.example

export const fromExample = {
  ...wrapWithRootSelector(getExampleState, exampleSelectors),
}

