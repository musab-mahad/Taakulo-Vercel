import {createSlice, PayloadAction} from "@reduxjs/toolkit";

interface IToast {
    isOpen?: boolean;
    persist?: boolean;
    status: 'SUCCESS' | 'WARNING' | 'ERROR' | 'INFO' | null;
    message: string;
    title?: string;
}

const initialState: IToast = {
    isOpen: false,
    persist: false,
    status: null,
    message: '',
    title: ''
}

const toastSlice = createSlice({
    name: 'toast',
    initialState,
    reducers: {
        openToast(state, action: PayloadAction<IToast>) {
            state.isOpen = true;
            state.persist = action?.payload?.persist;
            state.status = action.payload.status;
            state.message = action.payload.message;
            state.title = action.payload.title;
        },
        closeToast(state) {
            state.isOpen = false;
            state.status = null;
            state.message = '';
            state.title = '';
        }
    },
});

export const toastActions = toastSlice.actions;
export default toastSlice.reducer;
