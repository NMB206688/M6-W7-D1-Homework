import { TOGGLE_DARKTHEME } from "./actions";

const initialState = {
  darkTheme: false, // false = light, true = dark
};

export default function rootReducer(state = initialState, action) {
  switch (action.type) {
    case TOGGLE_DARKTHEME:
      return { ...state, darkTheme: !state.darkTheme };
    default:
      return state;
  }
}
