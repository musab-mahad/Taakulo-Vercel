import {createSlice, PayloadAction} from "@reduxjs/toolkit";

const initialState = {
    menuItems: [],
    selectedIndex: 0,
    maximumIndex: 4,
    fundRaiserIdentifier: "",
    fundRaiserObject: {},
    loading: false,
    userToken: null,
    error: null,
    success: false,
};

const fundraiseSlice = createSlice({
    name: 'fundraiser',
    initialState,
    reducers: {
        setSelectedIndex(state, action: PayloadAction<any>) {
            state.selectedIndex = action.payload;
        },
        setFundRaiserIdentifier(state, action: PayloadAction<string>) {
            state.fundRaiserIdentifier = action.payload;
        },
        setFundRaiserObject(state, action: PayloadAction<any>) {
            // Check if payload is null, then clear the fundRaiserObject
            if (action.payload === null) {
                state.fundRaiserObject = {};
            } else {
                // Otherwise, merge the payload with the existing fundRaiserObject
                state.fundRaiserObject = action.payload;
            }
        },
    },
});

export const fundraiserActions = fundraiseSlice.actions;
export default fundraiseSlice.reducer;
