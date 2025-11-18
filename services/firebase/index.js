import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { collection, addDoc, getDocs, query, where, limit } from 'firebase/firestore';

import { auth, db } from '../../firebaseConfig'; 
import { saveUser } from '../storage';

export const registerUser = async (email, password, name) => {
  console.log("Registering user in service:", { name, email, password }); // Debugging
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;

  console.log("Firebase Auth user created:", user); 
  console.log("User registered with UID:", user.uid); 

  const docRef = await addDoc(collection(db, 'mahasiswa'), {
    authUid: user.uid,
    name,
    email,
    createdAt: new Date(),
  });

  return { authUid: user.uid, docId: docRef.id };
};


export const loginUser = async (email, password) => {
  console.log("Logging in user in service:", { email, password });
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  const uid = userCredential.user.uid;

  const q = query(
    collection(db, 'mahasiswa'),
    where('authUid', '==', uid),
    limit(1)
  );

  const snapshot = await getDocs(q);

  if (snapshot.empty) {
    throw new Error('Data mahasiswa tidak ditemukan.');
  }

  const doc = snapshot.docs[0];
  const userData = { id: doc.id, ...doc.data() };

  console.log("Firebase Auth user logged in:", userData);

  await saveUser(userData);

  return userData;
};

export const getAllMahasiswa = async () => {
  const snapshot = await getDocs(collection(db, 'mahasiswa'));
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const logoutUser = async () => {
  await signOut(auth);
};