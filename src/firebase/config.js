// src/firebase/config.js

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

// 🔥 Configuración de tu proyecto Firebase
const firebaseConfig = {
  apiKey: "AIzaSyABB10WWeyAQhbGna87J7x37b6yd-hgJJk",
  authDomain: "proyectointegrador-33ec0.firebaseapp.com",
  projectId: "proyectointegrador-33ec0",
  storageBucket: "proyectointegrador-33ec0.firebasestorage.app",
  messagingSenderId: "689558623809",
  appId: "1:689558623809:web:4743417774bd2c54ba98c0",
  measurementId: "G-MFL1L4WDT1"
};

// 🚀 Inicializamos Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const analytics = getAnalytics(app);

// 🧩 Exportamos la base de datos para usarla en el CRUD
export { db };
