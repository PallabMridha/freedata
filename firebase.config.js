
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyA4gPO_Mt3sD3kvqkBSPFAYHqKaWrt4hvE",
  authDomain: "freedata-1f2b1.firebaseapp.com",
  projectId: "freedata-1f2b1",
  storageBucket: "freedata-1f2b1.firebasestorage.app",
  messagingSenderId: "1039327987600",
  appId: "1:1039327987600:web:4ceb1a554341071e429515",
  measurementId: "G-NP3R9TBKZR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default firebaseConfig