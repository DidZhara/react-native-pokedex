import firebase from '@react-native-firebase/app';
import '@react-native-firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyDQ2x00S7IKFuAkStzuuMVyhpnhfez895E",
  authDomain: "react-native-pokedex-773b9.firebaseapp.com",
  projectId: "react-native-pokedex-773b9",
  storageBucket: "react-native-pokedex-773b9.firebasestorage.app",
  messagingSenderId: "1044936656858",
  appId: "1:1044936656858:android:06c4ef15f3bda37533762e3",
  databaseURL: "https://react-native-pokedex-773b9.firebaseio.com"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

export default firebase;
