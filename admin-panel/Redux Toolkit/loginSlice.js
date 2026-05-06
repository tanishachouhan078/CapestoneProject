import { createSlice } from '@reduxjs/toolkit'
import Cookies from 'js-cookie'


var isLogin=Cookies.get('admin_login');
isLogin=isLogin ? 1:0;

const initialState = {
  value: isLogin,
}

export const loginSlice = createSlice({
  name: 'admin_login',
  initialState,
  reducers: {
    login: (state,action) => {
        state.value=(action.payload)
    },
    logout: (state) => {
        state.value=''
        Cookies.remove('admin_login')
    },
    register: (state,action) => {
        state.value=(action.payload)
    },
  },
})

export const { login, logout, register } = loginSlice.actions

export default loginSlice.reducer