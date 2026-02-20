import {createSlice, PayloadAction} from "@reduxjs/toolkit";

const initialState = {
    donationObject: null,
    selectedFundraiser: null,
    loading: false,
    error: null,
    success: false,
};

const donationSlice = createSlice({
    name: 'donation',
    initialState,
    reducers: {
        setDonationObject(state, action: PayloadAction<any>) {
            state.donationObject = action.payload;
        },
        setSelectedFundraiser(state, action: PayloadAction<any>) {
            state.selectedFundraiser = action.payload;
        },

    },
});

export const donationActions = donationSlice.actions;
export default donationSlice.reducer;
