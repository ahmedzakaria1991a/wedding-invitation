import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBkQ_Bg1wAbH7tMoYGVkfbGyPOgACk3p1k",
  authDomain: "wedding-invitation-7f1bc.firebaseapp.com",
  projectId: "wedding-invitation-7f1bc",
  storageBucket: "wedding-invitation-7f1bc.appspot.com",
  messagingSenderId: "1041378695976",
  appId: "1:1041378695976:web:c4daeed38f47ecb52c8e1d"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };