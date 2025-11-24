import { createContext, useReducer, useCallback, useMemo, useEffect } from "react";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile
} from "firebase/auth";
import { auth } from "../../firebase/config";

export const AuthContext = createContext(null);

// Action types
const AUTH_ACTIONS = {
  REGISTER: "REGISTER",
  LOGIN: "LOGIN",
  LOGOUT: "LOGOUT",
  UPDATE_USER: "UPDATE_USER",
  SET_LOADING: "SET_LOADING",
  SET_ERROR: "SET_ERROR",
  SET_USER: "SET_USER",
};

// Reducer for complex state logic
function authReducer(state, action) {
  switch (action.type) {
    case AUTH_ACTIONS.SET_LOADING:
      return {
        ...state,
        isLoading: action.payload,
      };
    case AUTH_ACTIONS.SET_ERROR:
      return {
        ...state,
        error: action.payload,
        isLoading: false,
      };
    case AUTH_ACTIONS.REGISTER:
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      };
    case AUTH_ACTIONS.LOGIN:
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
      };
    case AUTH_ACTIONS.LOGOUT:
      return {
        user: null,
        isAuthenticated: false,
      };
    case AUTH_ACTIONS.UPDATE_USER:
      return {
        ...state,
        user: { ...state.user, ...action.payload },
      };
    case AUTH_ACTIONS.SET_USER:
      return {
        ...state,
        user: action.payload,
        isAuthenticated: !!action.payload,
        isLoading: false,
        error: null,
      };
    default:
      return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, {
    user: null,
    isAuthenticated: false,
    isLoading: true,
    error: null,
  });

  // Firebase auth state listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        // User logged
        const userData = {
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          fullName: firebaseUser.displayName,
          photoURL: firebaseUser.photoURL,
        };
        dispatch({ type: AUTH_ACTIONS.SET_USER, payload: userData });
      } else {
        // User logged out
        dispatch({ type: AUTH_ACTIONS.SET_USER, payload: null });
      }
    });

    // Cleanup function
    return () => unsubscribe();
  }, []);

  // Login with Email/Password
  const login = useCallback(async (credentials) => {
    try {
      dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: true });

      const { email, password } = credentials;

      // Firebase login
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      const userData = {
        uid: userCredential.user.uid,
        email: userCredential.user.email,
        fullName: userCredential.user.displayName,
        photoURL: userCredential.user.photoURL,
      };

      dispatch({ type: AUTH_ACTIONS.LOGIN, payload: userData });
      return { success: true, user: userData };
    } catch (error) {
      let errorMessage = "Login failed. Please try again.";

      // Firebase error codes
      if (error.code === "auth/user-not-found") {
        errorMessage = "No user found with this email.";
      } else if (error.code === "auth/wrong-password") {
        errorMessage = "Incorrect password.";
      } else if (error.code === "auth/invalid-email") {
        errorMessage = "Invalid email address.";
      } else if (error.code === "auth/user-disabled") {
        errorMessage = "This account has been disabled.";
      }

      dispatch({ type: AUTH_ACTIONS.SET_ERROR, payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  }, []);

  // Register with Email/Password
  const register = useCallback(async (userData) => {
    try {
      dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: true });

      const { email, password, fullName } = userData;

      // Firebase registration
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      // Update display name
      if (fullName) {
        await updateProfile(userCredential.user, {
          displayName: fullName,
        });
      }

      const newUser = {
        uid: userCredential.user.uid,
        email: userCredential.user.email,
        fullName: fullName,
        photoURL: userCredential.user.photoURL,
      };

      dispatch({ type: AUTH_ACTIONS.REGISTER, payload: newUser });
      return { success: true, user: newUser };
    } catch (error) {
      let errorMessage = "Registration failed. Please try again.";

      // Firebase error codes
      if (error.code === "auth/email-already-in-use") {
        errorMessage = "Email already registered. Please login.";
      } else if (error.code === "auth/invalid-email") {
        errorMessage = "Invalid email address.";
      } else if (error.code === "auth/weak-password") {
        errorMessage = "Password should be at least 6 characters.";
      }

      dispatch({ type: AUTH_ACTIONS.SET_ERROR, payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  }, []);

  // Logout
  const logout = useCallback(async () => {
    try {
      await signOut(auth);
      dispatch({ type: AUTH_ACTIONS.LOGOUT });
      return { success: true };
    } catch (error) {
      dispatch({ type: AUTH_ACTIONS.SET_ERROR, payload: "Logout failed." });
      return { success: false, error: "Logout failed." };
    }
  }, []);

  const updateUser = useCallback(async (userData) => {
    try {
      const currentUser = auth.currentUser;

      if (currentUser && userData.fullName) {
        await updateProfile(currentUser, {
          displayName: userData.fullName,
        });
      }

      dispatch({ type: AUTH_ACTIONS.UPDATE_USER, payload: userData });
      return { success: true };
    } catch (error) {
      dispatch({ type: AUTH_ACTIONS.SET_ERROR, payload: "Update failed." });
      return { success: false, error: "Update failed." };
    }
  }, []);

  // Memoize the context value to prevent unnecessary re-renders
  const value = useMemo(
    () => ({
      user: state.user,
      isAuthenticated: state.isAuthenticated,
      isLoading: state.isLoading,
      error: state.error,
      login,
      register,
      logout,
      updateUser,
    }),
    [
      state.user,
      state.isAuthenticated,
      state.isLoading,
      state.error,
      login,
      register,
      logout,
      updateUser,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
