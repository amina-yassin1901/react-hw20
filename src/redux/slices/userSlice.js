import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  users: [
    { id: 1, name: "Anna", email: "anna@exampel.com" },
    { id: 2, name: "Ivan", email: "ivan@exampel.com" },
    { id: 3, name: "Maria", email: "maria@exampel.com" },
  ],
};

const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
});

export default userSlice;
