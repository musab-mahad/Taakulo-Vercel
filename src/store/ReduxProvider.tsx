'use client';
import React from "react";
import {persistor, store} from "@/store/index";
import {PersistGate} from "redux-persist/integration/react";
import {Provider} from "react-redux";

export default function ReduxProvider(
    {
        children,
    }: {
        children: React.ReactNode
    }) {
    return (
        <Provider store={store}>
            <PersistGate persistor={persistor}>
                {children}
            </PersistGate>
        </Provider>
    )
}
