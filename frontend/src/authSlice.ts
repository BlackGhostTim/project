import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api, { setAuthToken } from "./api";

interface AuthState {
  token?: string;
  loading: boolean;
  error?: string;
  isAdmin: boolean;
}

const initialState: AuthState = {
  token: undefined,
  loading: false,
  error: undefined,
  isAdmin: false
};

export const login = createAsyncThunk("auth/login", async ({ username, password }: { username: string; password: string }) => {
  const res = await api.post("/auth/login", { username, password });
  return res.data;
});

const slice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.token = undefined;
      state.isAdmin = false;
      setAuthToken(undefined);
      localStorage.removeItem("admin_token");
    },
    setToken(state, action) {
      state.token = action.payload;
      state.isAdmin = !!action.payload;
      setAuthToken(action.payload);
      if (action.payload) localStorage.setItem("admin_token", action.payload);
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (s) => { s.loading = true; s.error = undefined; })
      .addCase(login.fulfilled, (s, a) => {
        s.loading = false;
        s.token = a.payload.token;
        s.isAdmin = true;
        setAuthToken(a.payload.token);
        localStorage.setItem("admin_token", a.payload.token);
      })
      .addCase(login.rejected, (s, a) => { s.loading = false; s.error = a.error.message; });
  }
});

export const { logout, setToken } = slice.actions;
export default slice.reducer;
