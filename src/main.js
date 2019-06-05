// The Vue build version to load with the `import` command
// (runtime-only or standalone) has been set in webpack.base.conf with an alias.
import Vue from 'vue'
import App from './App'
import router from './router' 
import firebase from 'firebase'

// Notification
import Notifications from 'vue-notification'
Vue.use(Notifications)

Vue.config.productionTip = false

// Global progress bar
import VueProgressBar from 'vue-progressbar'

Vue.use(VueProgressBar, {
  color: '#f4c20d',
  failedColor: 'red',
  thickness: '3px',
  transition: {speed: '0.1s', opacity: '0.6s', termination: 400}
})

// Global Vue Workers (web workers)
import VueWorker from 'vue-worker'
Vue.use(VueWorker)

// Vue Slider
import VueSlider from 'vue-slider-component'
import 'vue-slider-component/theme/default.css'

Vue.component('VueSlider', VueSlider)

// Globals
let globalImages = getImages();
let globalMarks = getMarks();
let globalSessionInfo = getSessionInfo();

function getImages() {
  return {
    uploadedImages: []
  }
}

function getMarks() {
  return {
    savedMarks: []
  }
}

function getSessionInfo() {
  return {
    isLoading: {},
    currentUser: {}
  }
}

Vue.mixin({
  data() {
    return { globalImages, globalMarks, globalSessionInfo }
  },
  methods: {
    testFunction: function() {
      console.log('test function')
    }
  }
})

//
// Firebase Integration
//

var config = {
  apiKey: "AIzaSyBQA5ku31G1Knv-V88y5UW6hPYXqSrDv7A",
  authDomain: "wm-app-3ca35.firebaseapp.com",
  databaseURL: "https://wm-app-3ca35.firebaseio.com",
  projectId: "wm-app-3ca35",
  storageBucket: "wm-app-3ca35.appspot.com",
  messagingSenderId: "676559300512"
};
firebase.initializeApp(config);

// User Info
// user has Observer object on Auth object which is stored as a ref in globalSessionInfo below
firebase.auth().onAuthStateChanged(function(){
  let currentUser = firebase.auth().currentUser;
  if (currentUser) {
      // set user information 
      currentUser.isAnonymous ? Vue.set(globalSessionInfo.currentUser, 'isLoggedIn', false) : Vue.set(globalSessionInfo.currentUser, 'isLoggedIn', true); // treat anonymous users as logged out! they can provide feedback / stats 
      Vue.set(globalSessionInfo.currentUser, 'userId', currentUser.uid);
      Vue.set(globalSessionInfo.currentUser, 'displayName', currentUser.displayName);
      Vue.set(globalSessionInfo.currentUser, 'photoURL', currentUser.photoURL);
      Vue.set(globalSessionInfo.currentUser, 'isAnonymous', currentUser.isAnonymous);
      // display spinner
      Vue.set(globalSessionInfo.isLoading, 'templates', true)
      // refresh watermarks now that user is logged in
      refreshWatermarks()
  } else {
      // No currentUser is signed in.
      console.log('currentUser not logged in')
      Vue.set(globalSessionInfo, 'currentUser', {})
      Vue.set(globalSessionInfo.currentUser, 'isLoggedIn', false)
      Vue.set(globalMarks, 'savedMarks', [])
  }
});  

// keeping wm refresh in main.js to watch statechange and let firestore update
function refreshWatermarks() {
  setTimeout(function(){ 
    // Watch changes in watermarks
    const userId = globalSessionInfo.currentUser.userId
    const marksRef = firebase.firestore().collection('watermarks').doc(userId).collection('marks')  

    marksRef.onSnapshot(function(querySnapshot) {
      // display spinner
      Vue.set(globalSessionInfo.isLoading, 'templates', true)
      // remove all marks
      globalMarks.savedMarks = []
      // reload all marks
      querySnapshot.forEach(function(doc) {
        globalMarks.savedMarks.push(doc.data())
      });
      console.log('firebase triggered change!')
      // loading complete
      Vue.set(globalSessionInfo.isLoading, 'templates', false)      
    });
  }, 300);
}

/* eslint-disable no-new */
new Vue({
  el: '#app',
  router,
  components: { App },
  template: '<App/>',
  data() {
    return {
    }
  },
  mounted() {
    refreshWatermarks()
  }
})

