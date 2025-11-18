import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Menyimpan data user (sesi login) ke AsyncStorage.
 * @param {object} user - Objek data user yang didapat dari Firestore.
 */
export const saveUser = async (user) => {
  try {
    const jsonValue = JSON.stringify(user);
    await AsyncStorage.setItem("user_session", jsonValue);
  } catch (e) {
    console.error("Gagal menyimpan user ke AsyncStorage", e);
  }
}

/**
 * Mengambil data user (sesi login) dari AsyncStorage.
 * @returns {Promise<object|null>} - Objek data user jika ada, atau null.
 */
export const getUser = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem("user_session");
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (e) {
    console.error("Gagal mengambil user dari AsyncStorage", e);
    return null;
  }
}

/**
 * Menghapus data user (sesi login) dari AsyncStorage (untuk logout).
 */
export const clearUser = async () => {
  try {
    await AsyncStorage.removeItem("user_session");
  } catch (e) {
    console.error("Gagal menghapus user dari AsyncStorage", e);
  }
}