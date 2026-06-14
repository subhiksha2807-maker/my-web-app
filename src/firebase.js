import { initializeApp } from 'firebase/app';
import { 
  getFirestore, 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  orderBy, 
  deleteDoc, 
  doc,
  serverTimestamp 
} from 'firebase/firestore';

// Check if Firebase environment variables are provided
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

const isFirebaseConfigured = !!(
  firebaseConfig.apiKey && 
  firebaseConfig.projectId && 
  firebaseConfig.appId
);

let db = null;

if (isFirebaseConfigured) {
  try {
    const app = initializeApp(firebaseConfig);
    db = getFirestore(app);
    console.log('Firebase initialized successfully.');
  } catch (error) {
    console.error('Failed to initialize Firebase, falling back to mock mode:', error);
  }
} else {
  console.log('Firebase environment variables missing. Operating in local mock database mode.');
}

// Save response to database (Firestore or Mock LocalStorage)
export async function saveResponse(answers) {
  if (db) {
    try {
      const docRef = await addDoc(collection(db, 'responses'), {
        answers,
        timestamp: serverTimestamp()
      });
      return { success: true, id: docRef.id };
    } catch (error) {
      console.error('Error saving to Firestore:', error);
      throw error;
    }
  } else {
    // Mock simulation
    return new Promise((resolve) => {
      setTimeout(() => {
        const localData = JSON.parse(localStorage.getItem('letter_responses') || '[]');
        const newResponse = {
          id: 'mock_' + Math.random().toString(36).substring(2, 11),
          answers,
          timestamp: new Date().toISOString()
        };
        localData.push(newResponse);
        localStorage.setItem('letter_responses', JSON.stringify(localData));
        console.log('Saved mock response:', newResponse);
        resolve({ success: true, id: newResponse.id });
      }, 1500); // 1.5 seconds latency simulator
    });
  }
}

// Fetch all responses (Firestore or Mock LocalStorage)
export async function fetchResponses() {
  if (db) {
    try {
      const q = query(collection(db, 'responses'), orderBy('timestamp', 'desc'));
      const querySnapshot = await getDocs(q);
      const responses = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        responses.push({
          id: doc.id,
          answers: data.answers,
          timestamp: data.timestamp?.toDate ? data.timestamp.toDate().toISOString() : new Date().toISOString()
        });
      });
      return responses;
    } catch (error) {
      console.error('Error fetching from Firestore:', error);
      throw error;
    }
  } else {
    // Mock simulation
    return new Promise((resolve) => {
      setTimeout(() => {
        const localData = JSON.parse(localStorage.getItem('letter_responses') || '[]');
        // Sort descending by timestamp
        const sortedData = [...localData].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        resolve(sortedData);
      }, 800); // 0.8 seconds latency simulator
    });
  }
}

// Delete a response (Firestore or Mock LocalStorage)
export async function deleteResponse(id) {
  if (db) {
    try {
      await deleteDoc(doc(db, 'responses', id));
      return { success: true };
    } catch (error) {
      console.error('Error deleting from Firestore:', error);
      throw error;
    }
  } else {
    return new Promise((resolve) => {
      setTimeout(() => {
        const localData = JSON.parse(localStorage.getItem('letter_responses') || '[]');
        const filteredData = localData.filter(item => item.id !== id);
        localStorage.setItem('letter_responses', JSON.stringify(filteredData));
        resolve({ success: true });
      }, 500);
    });
  }
}
