import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAO9-wB6oIM9eZRyAQahhfGhx-_QV5ndRk",
  authDomain: "foodorderapp-9e49d.firebaseapp.com",
  projectId: "foodorderapp-9e49d",
  storageBucket: "foodorderapp-9e49d.firebasestorage.app",
  messagingSenderId: "226260916256",
  appId: "1:226260916256:web:dc5f56e5a7530525d14445",
  measurementId: "G-GZE3107LY8"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
