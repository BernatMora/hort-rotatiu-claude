import React from 'react'
import { connect } from 'react-redux'

import { RootState } from '../providers/rootReducer'
import { doTheThing } from '../providers/example/actions'
import { fromExample } from '../providers/rootSelectors'

interface Props {
  name: string
  thingsDone?: number
  onDoTheThing?: () => void
}

export const Hello: React.FC<Props> = ({
  name,
  thingsDone,
  onDoTheThing = () => {},
}) => {
  return (
    <div>
      <h1>Hello {name}!</h1>
      <div>Things done: {thingsDone}</div>
      <button onClick={onDoTheThing}>Do the thing</button>
    </div>
  )
}

const mapStateToProps = (state: RootState) => {
  return {
    thingsDone: fromExample.getThingsDone(state),
  }
}

const mapDispatchToProps = (dispatch) => {
  return {
    onDoTheThing: () => dispatch(doTheThing()),
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(Hello)
