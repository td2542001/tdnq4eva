// ====== BƯỚC 1: dán cấu hình Firebase của bạn vào đây ======
// Firebase Console → Project settings → Your apps → Web app → SDK setup and configuration → Config
export const firebaseConfig = {
  apiKey: "DAN_VAO_DAY",
  authDomain: "DAN_VAO_DAY.firebaseapp.com",
  projectId: "DAN_VAO_DAY",
  storageBucket: "DAN_VAO_DAY.appspot.com",
  messagingSenderId: "DAN_VAO_DAY",
  appId: "DAN_VAO_DAY"
};

// ====== BƯỚC 2: email Google của hai đứa (phải giống hệt trong firestore.rules) ======
export const ALLOWED = [
  "email-cua-ban@gmail.com",
  "email-cua-vo@gmail.com"
];
