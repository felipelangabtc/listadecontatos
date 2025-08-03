import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Contact } from "./type";

const initialState: Contact[] = [];

const contactsSlice = createSlice({
  name: "contacts",
  initialState,
  reducers: {
    adicionarContato: (state, action: PayloadAction<Contact>) => {
      state.push(action.payload);
    },
    removerContato: (state, action: PayloadAction<string>) => {
      return state.filter((contact) => contact.id !== action.payload);
    },
    editarContatos: (state, action: PayloadAction<Contact>) => {
      const index = state.findIndex((c) => c.id === action.payload.id);
      if (index !== -1) {
        state[index] = action.payload;
      }
    },
  },
});

export const { adicionarContato, removerContato, editarContatos } =
  contactsSlice.actions;
export default contactsSlice.reducer;
