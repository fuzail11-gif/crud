import { combineReducers, createStore } from "@reduxjs/toolkit";
import { itemReducer } from "./reducer/reducers";

const rootReducers = combineReducers({
  itemData: itemReducer,
});

export const store = createStore(rootReducers);
