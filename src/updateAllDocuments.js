// import { db } from './firebaseConfig';
// import { collection, getDocs, doc, updateDoc } from 'firebase/firestore';

// // Function to update all documents in the "playlists" collection
// async function updateAllDocuments() {
//     const playlistsCollection = collection(db, "playlists");  // Reference to the "playlists" collection
//     const querySnapshot = await getDocs(playlistsCollection);  // Get all documents in the collection

//     // Use for...of loop to handle async operations properly
//     for (const docSnapshot of querySnapshot.docs) {
//         const docRef = doc(db, "playlists", docSnapshot.id);  // Reference to the current document
//         await updateDoc(docRef, {
//             topic: 1,
//             viewcount: 1,
//         });

//         console.log(`Document ${docSnapshot.id} updated successfully`);
//     }
// }

// // Call the function to update all documents
// updateAllDocuments();
// export default updateAllDocuments;
