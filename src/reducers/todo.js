import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

let API = "http://37.27.29.18:8001/api/to-dos";

const initialState = {
    data: [],
    isLoading: false,
};

export const GetData = createAsyncThunk("todo/GetData", async () => {

    try {
        let { data } = await axios.get(API);
        return data.data;
    } catch (error) {
        console.log(error);
    }

});

export const DeleteData = createAsyncThunk("todo/DeleteData", async (id, { dispatch }) => {

    try {
        await axios.delete(`${API}?id=${id}`);
        dispatch(GetData());
    } catch (error) {
        console.log(error);
    }

});

export const AddData = createAsyncThunk("todo/AddData", async (newUser, { dispatch }) => {

    try {
        await axios.post(API, newUser);
        dispatch(GetData());
    } catch (error) {
        console.log(error);
    }

});

export const AddImageData = createAsyncThunk("todo/AddImageData", async ({ id, formData }, { dispatch }) => {

    try {
        await axios.post(`http://37.27.29.18:8001/api/to-dos/${id}/images`, formData, {
            headers: { "Content-Type": "multipart/form-data" }
        });
        dispatch(GetData());
    } catch (error) {
        console.log(error);
    }

});

export const DelImageData = createAsyncThunk("todo/DelImageData", async (id, { dispatch }) => {

    try {
        await axios.delete(`http://37.27.29.18:8001/api/to-dos/images/${id}`)
        dispatch(GetData());
    } catch (error) {
        console.log(error);
    }

});

export const EditData = createAsyncThunk("todo/EditData", async (updatedUser, { dispatch }) => {

    try {
        await axios.put(API, updatedUser);
        dispatch(GetData());
    } catch (error) {
        console.log(error);
    }

});

export const CheckData = createAsyncThunk("todo/CheckData", async (el, { dispatch }) => {

    try {
        await axios.put(`http://37.27.29.18:8001/completed?id=${el.id}`, { isCompleted: !el.isCompleted });
        dispatch(GetData());
    } catch (error) {
        console.log(error);
    }

});

export const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(GetData.pending, (state) => {
            state.isLoading = true;
        });
        builder.addCase(GetData.fulfilled, (state, action) => {
            state.isLoading = false;
            state.data = action.payload;
        });
        builder.addCase(GetData.rejected, (state) => {
            state.isLoading = false;
        });
    }
})

export default todoSlice.reducer;