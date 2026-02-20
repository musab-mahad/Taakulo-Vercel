import {createSlice, PayloadAction} from "@reduxjs/toolkit";

const initialState = {
    isAuthenticated: false,
    loading: false,
    userData: {
        code: "",
        email: "",
        phone: "",
        firstName: "",
        lastName: "",
    },
    userToken: null,
    tokenExpiryTime: 0,
    error: null,
    success: false,
}

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setUserData(state, action: PayloadAction<any>) {
            state.userData = action.payload;
        },
        setTokenExpiryTime(state, action: PayloadAction<number>) {
            state.tokenExpiryTime = Date.now() + action.payload;
        },
        setLoading(state, action: PayloadAction<boolean>) {
            state.loading = action.payload;
        },
        setError(state, action: PayloadAction<any>) {
            state.error = action.payload;
        },
        setSuccess(state, action: PayloadAction<boolean>) {
            state.success = action.payload;
        },
        setToken(state, action: PayloadAction<any>) {
            if (action.payload) state.isAuthenticated = true;
            state.userToken = action.payload;
        },
        logout(state) {
            state.userToken = null;
            state.isAuthenticated = false;
            state.userData = initialState.userData;
            state = initialState;
            localStorage.clear();
        }
    },
});

export const authActions = authSlice.actions;
export default authSlice.reducer;
