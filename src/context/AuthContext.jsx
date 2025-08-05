import { useContext, createContext, useReducer } from "react";
const AppContext = createContext();

const initialState = {
  user: null,
  isAuth: false,
};

function reducer(state, action) {
  switch (action.type) {
    case "createAccount":
      return { ...state, user: action.payload };
    case "currUser":
      return { ...state, user: action.payload };
    case "updateAuthState":
      return { ...state, isAuth: action.payload };
    case "updateUserWallet":
      return {
        ...state,
        user: action.payload,
      };
    default:
      throw new Error("Something went wrong");
  }
}

function AppProvider({ children }) {
  let [{ user, isAuth }, dispatch] = useReducer(reducer, initialState);

  function deleteAccount() {
    dispatch({ type: "createAccount", payload: null });
  }

  function updateUserWallet(amount) {
    dispatch({ type: "updateUserWallet", payload: amount });
  }

  function getCurrentUser() {
    const user = localStorage.getItem("user");

    if (user != null || user != undefined) {
      const currentUser = JSON.parse(user);

      dispatch({ type: "currUser", payload: currentUser });
      dispatch({ type: "updateAuthState", payload: true });
    } else {
      dispatch({ type: "updateAuthState", payload: false });
    }
  }

  return (
    <AppContext.Provider
      value={{
        user,
        isAuth,
        dispatch,
        updateUserWallet,
        getCurrentUser,
        deleteAccount,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
function useAppState() {
  const context = useContext(AppContext);

  if (context === undefined) return;

  return context;
}

export { AppProvider, useAppState };
