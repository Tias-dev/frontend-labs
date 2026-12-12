import { combineReducers } from "@reduxjs/toolkit";
import bucketReducer from "./bucket";
import historyReducer from "./ordersHistory";

const rootReducer = combineReducers({ bucketReducer, historyReducer });

export default rootReducer;
