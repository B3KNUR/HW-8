import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = { 
  apiKey: "AIzaSyDUNHQLTleYRhPTdE5rQZ8l_qHLE94zx0g", 
  authDomain: "auth-cdf07.firebaseapp.com", 
  projectId: "auth-cdf07", 
  storageBucket: "auth-cdf07.firebasestorage.app", 
  messagingSenderId: "262648654380", 
  appId: "1:262648654380:web:3f7aaf09b2fbc77add3f89" 
};


const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export default app;
