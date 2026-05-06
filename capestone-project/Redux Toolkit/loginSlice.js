import { createSlice } from '@reduxjs/toolkit'
import Cookies from 'js-cookie'


var isLogin=Cookies.get('user_login');
isLogin=isLogin ? 1:0;

const initialState = {
  value: isLogin,
}

export const loginSlice = createSlice({
  name: 'user_login',
  initialState,
  reducers: {
    login: (state,action) => {
        state.value=(action.payload)
    },
    logout: (state) => {
        state.value=''
        Cookies.remove('user_login')
    },
    register: (state,action) => {
        state.value=(action.payload)
    },
  },
})

export const { login, logout, register } = loginSlice.actions

export default loginSlice.reducer