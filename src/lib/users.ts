import { collection, getDocs, doc, getDoc, updateDoc, setDoc, query, where, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase';

export interface UserProfile {
  phone?: string;
  age?: number;
  dateOfBirth?: string;
  gender?: 'male' | 'female' | 'other' | '';
}

export interface UserAddress {
  fullName: string;
  phone: string;
  addressLine1: string;
  city: string;
  state: string;
  pincode: string;
}

export interface UserData {
  uid: string;
  email: string;
  displayName: string;
  profile?: UserProfile;
  address?: UserAddress;
  createdAt: any;
  updatedAt?: any;
  status?: 'active' | 'blocked';
  profileComplete?: boolean;
}

// Calculate profile completion percentage
export function calculateProfileCompletion(user: UserData): number {
  let completed = 0;
  const total = 7; // total fields to complete
  
  if (user.displayName) completed++;
  if (user.email) completed++;
  if (user.profile?.phone) completed++;
  if (user.profile?.age) completed++;
  if (user.profile?.dateOfBirth) completed++;
  if (user.profile?.gender) completed++;
  if (user.address?.addressLine1) completed++;
  
  return Math.round((completed / total) * 100);
}

const USERS_COLLECTION = 'users';

// Fetch all users from Firebase
export async function getUsers(): Promise<UserData[]> {
  try {
    const querySnapshot = await getDocs(collection(db, USERS_COLLECTION));
    const users: UserData[] = [];
    querySnapshot.forEach((doc) => {
      users.push(doc.data() as UserData);
    });
    return users;
  } catch (error) {
    console.error('Error fetching users:', error);
    return [];
  }
}

// Fetch single user by email
export async function getUserByEmail(email: string): Promise<UserData | null> {
  try {
    const docRef = doc(db, USERS_COLLECTION, email);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return docSnap.data() as UserData;
    }
    return null;
  } catch (error) {
    console.error('Error fetching user:', error);
    return null;
  }
}

// Update user data
export async function updateUser(email: string, data: Partial<UserData>): Promise<boolean> {
  try {
    const docRef = doc(db, USERS_COLLECTION, email);
    await updateDoc(docRef, {
      ...data,
      updatedAt: serverTimestamp(),
    });
    return true;
  } catch (error) {
    console.error('Error updating user:', error);
    return false;
  }
}

// Save user profile (merge with existing data)
export async function saveUserProfile(email: string, profile: UserProfile): Promise<boolean> {
  try {
    const docRef = doc(db, USERS_COLLECTION, email);
    const user = await getUserByEmail(email);
    
    if (user) {
      await updateDoc(docRef, {
        profile,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(docRef, {
        email,
        profile,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return true;
  } catch (error) {
    console.error('Error saving user profile:', error);
    return false;
  }
}

// Save user address
export async function saveUserAddress(email: string, address: UserAddress): Promise<boolean> {
  try {
    const docRef = doc(db, USERS_COLLECTION, email);
    await updateDoc(docRef, {
      address,
      updatedAt: serverTimestamp(),
    });
    return true;
  } catch (error) {
    console.error('Error saving user address:', error);
    return false;
  }
}
