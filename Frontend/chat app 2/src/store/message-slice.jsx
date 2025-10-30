import { createSlice } from "@reduxjs/toolkit";
const initialGroupId = localStorage.getItem("groupId");
const initialGroupName = localStorage.getItem("groupname");
const initialIsAdmin = localStorage.getItem("isAdmin");
const convertToBooleanIsAdmin = initialIsAdmin === "true";
const initialMessageState = {
  messages: [],
  groups: [],

};

const messageSlice = createSlice({
  name: "message",
  initialState: initialMessageState,
  reducers: {
    setMessages(state, action) {
      state.messages = action.payload;
    },
    setGroups(state, action) {
      state.groups = action.payload;
      localStorage.setItem("groups", JSON.stringify(action.payload));
    },
    setGroupId(state, action) {
      state.groupId = action.payload;
      localStorage.setItem("groupId", action.payload);
    },
 
  },
});

export const messageActions = messageSlice.actions;
export default messageSlice.reducer;
