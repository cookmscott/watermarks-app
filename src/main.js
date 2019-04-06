// The Vue build version to load with the `import` command
// (runtime-only or standalone) has been set in webpack.base.conf with an alias.
import Vue from 'vue'
import App from './App'
import router from './router' 
import firebase from 'firebase'

Vue.config.productionTip = false

//
// Firebase Integration
//

// Initialize Firebase -- OMGSCOTT put in separate configuration file later!

var config = {
  apiKey: "AIzaSyBQA5ku31G1Knv-V88y5UW6hPYXqSrDv7A",
  authDomain: "wm-app-3ca35.firebaseapp.com",
  databaseURL: "https://wm-app-3ca35.firebaseio.com",
  projectId: "wm-app-3ca35",
  storageBucket: "wm-app-3ca35.appspot.com",
  messagingSenderId: "676559300512"
};
firebase.initializeApp(config);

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

// User Info
firebase.auth().onAuthStateChanged(function(){
  let user = firebase.auth().currentUser;
  if (user) {
    Vue.set(globalSessionInfo, 'user', {});
    Vue.set(globalSessionInfo.user, 'loggedIn', true);
    Vue.set(globalSessionInfo.user, 'displayName', user.displayName);
    Vue.set(globalSessionInfo.user, 'photoURL', user.photoURL);

  } else {
    // No user is signed in.
    console.log('user not logged in')
    Vue.set(globalSessionInfo, 'user', null)
  }
});

/* eslint-disable no-new */
new Vue({
  el: '#app',
  router,
  components: { App },
  template: '<App/>',
  data() {
    return {
    }
  }
})

