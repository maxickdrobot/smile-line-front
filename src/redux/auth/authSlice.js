import { createSlice } from "@reduxjs/toolkit";
import { login, me, registration, logout } from "./authThunks";
import { ERROR_MESSAGES } from "../../constants/errorMessages";

const initialState = {
  user: null,
  loading: false,
  error: null,
  isAuthChecked: false,
  modal: {
    open: false,
    message: null,
    type: "info",
  },
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuthModal: (state, action) => {
      state.modal = {
        open: true,
        message: action.payload.message,
        type: action.payload.type || "info",
      };
    },

    clearAuthModal: (state) => {
      state.modal = {
        open: false,
        message: null,
        type: "info",
      };
    },
  },

  extraReducers: (builder) => {
    builder

      // REGISTER
      .addCase(registration.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registration.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;

        state.modal = {
          open: true,
          message: "Check your email to finish registration",
          type: "info",
        };
      })
      .addCase(registration.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;

        state.modal = {
          open: true,
          message: ERROR_MESSAGES[action.payload?.code] || "Something went wrong",
          type: "error",
        };
      })

      // LOGIN
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;

        state.modal = {
          open: true,
          message: ERROR_MESSAGES[action.payload?.code] || "Something went wrong",
          type: "error",
        };
      })

      // ME
      .addCase(me.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(me.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthChecked = true;
      })
      .addCase(me.rejected, (state, action) => {
        state.loading = false;
        state.user = null;
        state.isAuthChecked = true;
        state.error = action.payload;
      })

      // LOGOUT
      .addCase(logout.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(logout.fulfilled, (state) => {
        state.loading = false;
        state.user = null;
        state.error = null;
        state.modal = {
          open: false,
          message: null,
          type: "info",
        };
      })
      .addCase(logout.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;

        state.modal = {
          open: true,
          message: ERROR_MESSAGES[action.payload?.code] || "Something went wrong",
          type: "error",
        };
      });
  },
});

export const { setAuthModal, clearAuthModal } = authSlice.actions;
export default authSlice.reducer;
