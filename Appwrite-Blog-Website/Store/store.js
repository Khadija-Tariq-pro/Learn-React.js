import {configureStore} from '@reduxjs/toolkit';
import { login, logout } from './Authslice.js';

const store = configureStore({
    reducer:{ login, logout }
});

export default store;
