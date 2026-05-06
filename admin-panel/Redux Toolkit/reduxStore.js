import { configureStore } from '@reduxjs/toolkit'
import { loginSlice } from './loginSlice'

export const reduxStore = configureStore({
  reducer: {
    admin_login:loginSlice,
  },
})