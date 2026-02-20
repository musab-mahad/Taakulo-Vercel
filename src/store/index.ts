import {combineReducers, configureStore} from "@reduxjs/toolkit";
import {persistReducer, persistStore} from "redux-persist";
import {FLUSH, PAUSE, PERSIST, PURGE, REGISTER, REHYDRATE} from "redux-persist/es/constants";
import storage from "@/store/customeStorage";
import hardSet from "redux-persist/es/stateReconciler/hardSet";
import authReducer from "@/store/slice/auth";
import toastReducer from "@/store/slice/toast";
import fundraiserReducer from "@/store/slice/fundraiserSlice";
import donationReducer from "@/store/slice/donationSlice";

// Create a persistConfig object
const persistConfig = {
    key: "root",
    storage,
    blacklist: ['toast'],
    stateReconciler: hardSet,
    // Add any other configuration options you need
};

const rootReducer: any = combineReducers({
    auth: authReducer,
    fundraiser: fundraiserReducer,
    donation: donationReducer,
    // kyc: kycReducer,
    // authCreateAccount: authCreateAccountReducer,
    // myPortfolio: myPortfolioReducer,
    // reusableData: reusableDataReducer,
    // investState: investStateReducer,
    // topUpWithdrawal: topUpWithdrawalReducer,
    toast: toastReducer,
})


//Persist reducers
const persistedReducer = persistReducer(persistConfig, rootReducer);


const store = configureStore({
    reducer: persistedReducer,

    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }),
})


// Create a persisted store
// export const persistor = persistStore(store);
const persistor = persistStore(store);

// export {store, persistor};
export {store, persistor};


// import { PURGE } from 'redux-persist';
//
// // ...
//
// extraReducers: (builder) => {
//     builder.addCase(PURGE, (state) => {
//         customEntityAdapter.removeAll(state);
//     });
// }
// Replace customEntityAdapter with the adapter or logic for the specific slice you want to clear.
//
