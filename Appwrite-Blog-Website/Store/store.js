import {configureStore} from '@reduxjs/toolkit';
import authReducer from './Authslice.js';

const store = configureStore({
    reducer: {
        auth: authReducer
    }
});

export default store;
