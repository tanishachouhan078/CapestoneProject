
import { configureStore } from '@reduxjs/toolkit'
import  loginSlice  from './loginSlice'

export const reduxStore = configureStore({
  reducer: {
    user_login:loginSlice,
  },
})