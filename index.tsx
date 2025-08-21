import React, { Component } from 'react'
import { render } from 'react-dom'
import { Provider } from 'react-redux'
import { createStore } from 'redux'

import Hello from './components/Hello'
import { rootReducer } from './providers/rootReducer'
import './style.css'

interface Props { }

const APP_NAME = 'Example App'

const App: React.FC<Props> = () => {
  return (
    <div>
      <Hello name={APP_NAME} />
      <p>
        Start editing to see some magic happen :)
      </p>
    </div>
  )
}


const store = createStore(rootReducer)

render(
  <Provider store={store}>
    <App />
  </Provider>,
  document.getElementById('root')
)
