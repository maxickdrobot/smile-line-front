import { createAsyncThunk } from "@reduxjs/toolkit";
import { registerUser, loginUser, logoutUser, getMe } from "./authService";

// helper
const handleThunkError = (err, thunkAPI) =>
  thunkAPI.rejectWithValue({
    message: err.message,
    status: err.status || 500,
    code: err.code,
  });

export const registration = createAsyncThunk("auth/registration", async (data, thunkAPI) => {
  try {
    return await registerUser(data);
  } catch (err) {
    return handleThunkError(err, thunkAPI);
  }
});

export const login = createAsyncThunk("auth/login", async (data, thunkAPI) => {
  try {
    return await loginUser(data);
  } catch (err) {
    return handleThunkError(err, thunkAPI);
  }
});

export const me = createAsyncThunk("auth/me", async (_, thunkAPI) => {
  try {
    return await getMe();
  } catch (err) {
    return handleThunkError(err, thunkAPI);
  }
});

export const logout = createAsyncThunk("auth/logout", async (_, thunkAPI) => {
  try {
    await logoutUser();
    return true;
  } catch (err) {
    return handleThunkError(err, thunkAPI);
  }
});
