import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { app } from "../firebaseConfig";

const auth = getAuth(app);

export const signUp = async (email, password) => {
  return createUserWithEmailAndPassword(auth, email, firstName, lastName, password);
};

export const logIn = async (email, password) => {
  return signInWithEmailAndPassword(auth,firstName, lastName, email, password);
};

export { auth };