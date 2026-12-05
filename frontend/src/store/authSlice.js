import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api, { errMsg } from '../api';

const saved = localStorage.getItem('user');

export const authenticate = createAsyncThunk('auth/authenticate', async ({ mode, form }, { rejectWithValue }) => {
  try {
    const { data } = await api.post(`/auth/${mode}`, form);
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    return data.user;
  } catch (e) {
    return rejectWithValue(errMsg(e));
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: saved ? JSON.parse(saved) : null, loading: false, error: null },
  reducers: {
    logout(state) {
      state.user = null;
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    },
  },
  extraReducers: (b) => {
    b.addCase(authenticate.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(authenticate.fulfilled, (s, a) => { s.loading = false; s.user = a.payload; })
      .addCase(authenticate.rejected, (s, a) => { s.loading = false; s.error = a.payload; });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
