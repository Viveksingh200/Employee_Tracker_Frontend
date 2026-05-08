"use client"
import { store } from '@/store/store'
import React from 'react'
import { Provider } from 'react-redux'
import GlobalModal from '../ui/GlobalModal'

const ReduxProvider = ({children}) => {
  return (
    <div>
      <Provider store={store}>
        {children}
        <GlobalModal /> 
      </Provider>
    </div>
  )
}

export default ReduxProvider
