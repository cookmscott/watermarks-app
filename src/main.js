// The Vue build version to load with the `import` command
// (runtime-only or standalone) has been set in webpack.base.conf with an alias.
import Vue from 'vue'
import App from './App'
import router from './router' 

// Load Firebase Config
import firebase from 'firebase'
// import './firebaseConfig.js'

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
firebase.auth().onAuthStateChanged(function(){
  let currentUser = firebase.auth().currentUser;
  if (currentUser) {
      Vue.set(globalSessionInfo, 'currentUser', {});
      Vue.set(globalSessionInfo.currentUser, 'isLoggedIn', true);
      Vue.set(globalSessionInfo.currentUser, 'userId', currentUser.uid);
      Vue.set(globalSessionInfo.currentUser, 'displayName', currentUser.displayName);
      Vue.set(globalSessionInfo.currentUser, 'photoURL', currentUser.photoURL);

  } else {
      // No currentUser is signed in.
      console.log('currentUser not logged in')
      Vue.set(globalSessionInfo, 'currentUser', {})
      Vue.set(globalSessionInfo.currentUser, 'isLoggedIn', false)
  }
});  

Vue.config.productionTip = false

// user has Observer object on Auth object which is stored as a ref in globalSessionInfo below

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

// Notification
import Notifications from 'vue-notification'
Vue.use(Notifications)

// Creating global variable store, globalImages.variables, as mixin available to all components
/*
id: '', 
fileRef: '', // file from HTML FileList
dataURL: '', // full size image
fileName: '',
fileSize: '',
properties: {
  height: '', 
  width: '',
  isScaledOnImport: false,
  aspectRatio: '' // make this computed?
  isScaled: false, // is image scaled
}
*/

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


Vue.mixin({
  created: function () {
    var myOption = this.$options.myOption
    if (myOption) {
      console.log(myOption)
    }
  }
})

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
    var me;
    me = this;
    setTimeout(function(){ 
      // Watch changes in watermarks
      const userId = me.globalSessionInfo.currentUser.userId
      const marksRef = firebase.firestore().collection('watermarks').doc(userId).collection('marks')  

      marksRef.onSnapshot(function(querySnapshot) {
        me.globalMarks.savedMarks = []
        querySnapshot.forEach(function(doc) {
          me.globalMarks.savedMarks.push(doc.data())
        });
        console.log('fb triggered change!')
      });

    }, 400);
    
  }
})

