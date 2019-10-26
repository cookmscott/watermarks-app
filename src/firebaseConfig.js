import firebase from 'firebase/app' 

// firebase utils 
const db = firebase.firestore() 

// date issue fix according to firebase 
const settings = { 
    timestampsInSnapshots: true 
} 
db.settings(settings) 

// firebase collections 
const watermarksCollection = db.collection('watermarks') 
  
export { 
    db, 
    watermarksCollection
} 