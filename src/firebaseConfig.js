// Replace with your own Firebase config
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
    apiKey: "AIzaSyBgO1OU--efmX489hFWXuWw70yKGCD92Y4",
    authDomain: "video-playlists-app.firebaseapp.com",
    projectId: "video-playlists-app",
    storageBucket: "video-playlists-app.firebasestorage.app",
    messagingSenderId: "532157008099",
    appId: "1:532157008099:web:3051f8ece0c4310e4eddd6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
