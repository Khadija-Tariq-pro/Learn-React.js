import { createSlice} from "@reduxjs/toolkit";

// for user authentication
const initialState = {
    status: false,
    user: null,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        //Actions
        login: (state, action) => {
            state.status = true;
            state.user = action.payload;
        },
        logout: (state) => {
            state.status = false;
            state.user = null;
        },
        
    }
});

export const { login, logout } = authSlice.actions;

export default authSlice.reducer;