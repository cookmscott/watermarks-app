<template>
  <div id="register-background" class="li-lo-background" ref="registerComponent">  
    <router-link to="/apply" class="logo">
      <div style="width: 200px; float: left;">
          <svg width="100%" height="100%" viewBox="0 0 441 49" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xml:space="preserve" xmlns:serif="http://www.serif.com/" style="fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:1.41421;">
              <g transform="matrix(1,0,0,1,-217.867,-443.326)">
                  <g transform="matrix(4.97792,0,0,5.01892,-1101.74,-1983.69)">
                      <text x="264.983px" y="492.946px" style="font-family:'Comfortaa-Bold', 'Comfortaa';font-weight:700;font-size:12px;fill:white;">W<tspan x="274.919px " y="492.946px ">a</tspan>termarks</text>
                      <text x="339.647px" y="492.946px" style="font-family:'Comfortaa-Bold', 'Comfortaa';font-weight:700;font-size:12px;fill:rgb(255,191,0);">.io</text>
                  </g>
              </g>
          </svg>
      </div>
    </router-link>  
    <router-link to="/apply" class="exit-button uk-modal-close-default"><i class="material-icons" style="font-size: 50px;">close</i></router-link>
    <div class="uk-container">
      <div class="uk-grid uk-flex-center">
        <!-- Register Box -->  
        <div style="z-index: 40;">
          <div class="register-box">
            <div class="register-box-form">
              <form v-on:keyup.enter="register" class="uk-form-stacked uk-margin-medium uk-margin-remove">
                <legend class="uk-legend uk-text-center">Create an account</legend>
                <!-- EMAIL -->
                <div class="uk-margin">
                  <label class="uk-form-label uk-margin-top" for="form-horizontal-text">Email</label>
                  <div class="uk-form-controls form-label">
                    <input autocomplete="email" v-model="email" class="uk-input uk-form-expand" id="form-horizontal-text" type="text">
                  </div>  
                  <!-- FULL NAME -->
                  <label class="uk-form-label uk-margin-top" for="form-horizontal-text">Full name</label>
                  <div class="uk-form-controls form-label">
                    <input autocomplete="name" v-model="name" class="uk-input uk-form-expand" id="form-horizontal-text" type="text">
                  </div>                   
                  <!-- PASSWORD -->   
                  <label class="uk-form-label uk-margin-top" for="form-horizontal-text">Password</label>
                  <div class="uk-form-controls">
                    <input v-model="password" class="uk-input uk-form-expand" id="form-horizontal-text" type="password">
                  </div>   
                  <!-- CONFRIM PASSWORD -->   
                  <label class="uk-form-label uk-margin-top" for="form-horizontal-text">Confirm password</label>
                  <div class="uk-form-controls">
                    <input v-model="passwordConfirm" class="uk-input uk-form-expand" id="form-horizontal-text" type="password">
                  </div>                                                   
                </div>  
                <!-- REGISTER BUTTON -->
                <a @click="register" class="uk-button uk-button-danger uk-margin uk-width-1-1" style="font-size: 16px; border-radius: 2px;"><b>Create Watermarks.io Account</b></a>
                <!-- Back to Login -->
                <div>
                  <!-- Register shows as modal at times. Login is an actual route, so choosing to go to it, make sure you close
                  if a modal by including uk-modal-close-default -->
                  <span>Have an account?&nbsp;</span> <router-link to="/login" class="uk-link uk-modal-close">Log in.</router-link>
                </div>        
              </form>
            </div>
          </div> 
        </div>
        <!-- Register Features -->
        <div v-show="featureShow" class="uk-padding-large-left" style="z-index: 40;">
          <div class="features-box">
            <div class="features-box-content">
              <legend class="uk-legend uk-text-center">Account Features</legend>
              <hr>
              <div class="uk-grid-collapse uk-grid uk-margin-top" uk-grid="">
                  <div class="uk-width-auto uk-first-column"><i class="material-icons wm-green2">check_circle_outline</i></div>
                  <div class="uk-width-expand uk-margin-small-left">
                    <b>Quick and free sign-up</b>
                    <br><span class="uk-text-small">Enter your email address to create an account</span>
                  </div>
              </div> 
              <div class="uk-grid-collapse uk-grid uk-margin-top" uk-grid="">
                  <div class="uk-width-auto uk-first-column"><i class="material-icons wm-green2">check_circle_outline</i></div>
                  <div class="uk-width-expand uk-margin-small-left">
                    <b>Save watermarks</b>
                    <br><span class="uk-text-small">Watermarks will be saved to the cloud for future use</span>
                  </div>
              </div> 
              <div class="uk-grid-collapse uk-grid uk-margin-top" uk-grid="">
                  <div class="uk-width-auto uk-first-column"><i class="material-icons wm-green2">check_circle_outline</i></div>
                  <div class="uk-width-expand uk-margin-small-left">
                    <b>Share photos</b>
                    <br><span class="uk-text-small">Send photos via link or social media</span>
                  </div>
              </div> 
              <hr>                                                    
            </div>
          </div> 
        </div>        
      </div>       
    </div>
    <!-- Floating Rotating Squares -->
    <ul class="bg-bubbles">
      <li></li>
      <li></li>
      <li></li>
      <li></li>
      <li></li>
      <li></li>
      <li></li>
      <li></li>
      <li></li>
      <li></li>
    </ul>   
  </div>
</template>

<script>
import Vue from 'vue'
import firebase from 'firebase'

  export default {
    name: 'Homepage',
    data () {
      return {
        email: '',
        name: '',
        password: '',
        passwordConfirm: '',
        featureShow: true
      }
    },
    methods: {
      register: function() {
        var me;
        me = this;
        // check if passwords match
        if (this.password != this.passwordConfirm) {
          UIkit.notification({message: 'Passwords must be the same', status: 'danger', pos: 'bottom-center'})
          return
        }

        // authenticate with firebase
        firebase.auth().createUserWithEmailAndPassword(this.email, this.password)
          .then(function(){
            // Notify successful
            UIkit.notification({message: '<i class="material-icons uk-inline wm-green2">how_to_reg</i> Account created.', pos: 'bottom-center'})            
            
            // Send Email verification
            let user = firebase.auth().currentUser;
            user.sendEmailVerification();    

            // Create Avatar
            var img = new Image();
            // need to wait for dataURL to be ready before setting or else it'll be blank
            img.onload = function () {
              // after user is created, add display name and profile pic
              if(user){
                // update firebase user to include displayName and Avatar
                user.updateProfile({
                  displayName: me.name,
                  photoURL: img.src
                }).then(
                  (s)=> {
                    // onAuthStateChange in main.js does not capture profile updates, so upon account creation it will not pull back the newly published
                    // displayName and photoURL... so I'm going to set these now
                    Vue.set(me.globalSessionInfo, 'currentUser', {});
                    Vue.set(me.globalSessionInfo.currentUser, 'isLoggedIn', true);                  
                    Vue.set(me.globalSessionInfo.currentUser, 'displayName', me.name);
                    Vue.set(me.globalSessionInfo.currentUser, 'photoURL', img.src);
                    // go home
                    me.$router.replace('/apply')
                  }
                )
              }
            }
            img.src = me.initialsImg(me.name, 40)              
          },
          function(err) {
            UIkit.notification({message: err.message, status: 'danger', pos: 'bottom-center'})
          }
        );
      },
      initialsImg: function(name, size) {
        name = name || '';
        size = size || 40;
        var colours = [
          "#22CAA3"
        ],
        nameSplit = String(name)
        .toUpperCase()
        .split(' '),
        charCodeSum = name
          .split('')
          .map((c) => {
            return c.charCodeAt(0)
          })
        .reduce((a, b) => a + b, 0)
        let initials, charIndex, colourIndex, canvas, context, dataURI;
        if (nameSplit.length == 1) {
          initials = nameSplit[0] ? nameSplit[0].charAt(0) : '?';
        } else {
          initials = nameSplit[0].charAt(0) + nameSplit[1].charAt(0);
        }
        if (window.devicePixelRatio) {
          size = (size * window.devicePixelRatio);
        }
        charIndex = (initials == '?' ? 72 : charCodeSum) - 64;
        colourIndex = charIndex % colours.length;
        canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        context = canvas.getContext("2d");
        context.fillStyle = colours[colourIndex];
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.font = Math.round(canvas.width / 2) + "px Poppins";
        context.textAlign = "center";
        context.fillStyle = "#FFF";
        context.fillText(initials, size / 2, size / 1.5);
        dataURI = canvas.toDataURL('image/jpeg', 0.90);
        canvas = null;
        return dataURI;
      }      
    },
    mounted() {
      let componentWidth = this.$refs.registerComponent.clientWidth
      if(componentWidth <= 600) {
        this.featureShow=false;
      }
    }
  }
</script>

<style scoped>

.uk-container {
  padding-top: 110px;
}

.logo {
  position:absolute;
  left:60px;
  top:60px;
  z-index: 222;
}

.exit-button {
  position:absolute;
  right:50px;
  top:50px;
  z-index: 222;
}

.features-box {
  border: 1px solid gray;
  border-radius: 5px;
  width: 400px;
  background: white;
  margin-bottom: 40px;
}

.features-box-content {
  padding: 40px;
  box-shadow: 0 2px 10px 0 rgba(0,0,0,.2);
  border-radius: 5px !important;
  z-index: 1550 !important;
  background-image: linear-gradient(120deg, #fdfbfb 0%, #ebedee 100%);  
}

.register-box {
  border: 1px solid gray;
  border-radius: 5px;
  width: 400px;
  background: white;
}

.register-box-form {
  padding: 40px;
  background-image: linear-gradient(120deg, #fdfbfb 0%, #ebedee 100%);  
  box-shadow: 0 2px 10px 0 rgba(0,0,0,.2);
  border-radius: 5px !important;
  z-index: 1550 !important;
}

.uk-form-label  {
  font-size: 16px;
}

.li-lo-background {
  height: 100%;
  /* background image */
  background: url('../../../static/backgrounds/login/wave_blue_background.png') no-repeat center center fixed; 
  -webkit-background-size: cover;
  -moz-background-size: cover;
  -o-background-size: cover;
  background-size: cover;  
  /* fill entire screen with no scroll */
	position: absolute;
	top: 50%;
	left: 0;
	width: 100%;
	height: 100vh;
	margin-top: -50vh;
	overflow: hidden;
}

.uk-input {
  border-radius: 3px !important;
}

/* Square Floating */
.bg-bubbles {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
}
.bg-bubbles li {
  position: absolute;
  list-style: none;
  display: block;
  width: 40px;
  height: 40px;
  background-color: rgba(255, 255, 255, 0.15);
  bottom: -160px;
  -webkit-animation: square 25s infinite;
  animation: square 25s infinite;
  transition-timing-function: linear;
}
.bg-bubbles li:nth-child(1) {
  left: 10%;
}
.bg-bubbles li:nth-child(2) {
  left: 20%;
  width: 80px;
  height: 80px;
  -webkit-animation-delay: 2s;
          animation-delay: 2s;
  -webkit-animation-duration: 17s;
          animation-duration: 17s;
}
.bg-bubbles li:nth-child(3) {
  left: 25%;
  -webkit-animation-delay: 4s;
          animation-delay: 4s;
}
.bg-bubbles li:nth-child(4) {
  left: 40%;
  width: 60px;
  height: 60px;
  -webkit-animation-duration: 22s;
          animation-duration: 22s;
  background-color: rgba(255, 255, 255, 0.25);
}
.bg-bubbles li:nth-child(5) {
  left: 70%;
}
.bg-bubbles li:nth-child(6) {
  left: 80%;
  width: 120px;
  height: 120px;
  -webkit-animation-delay: 3s;
          animation-delay: 3s;
  background-color: rgba(255, 255, 255, 0.2);
}
.bg-bubbles li:nth-child(7) {
  left: 32%;
  width: 160px;
  height: 160px;
  -webkit-animation-delay: 7s;
          animation-delay: 7s;
}
.bg-bubbles li:nth-child(8) {
  left: 55%;
  width: 20px;
  height: 20px;
  -webkit-animation-delay: 0s;
          animation-delay: 0s;
  -webkit-animation-duration: 40s;
          animation-duration: 40s;
}
.bg-bubbles li:nth-child(9) {
  left: 25%;
  width: 10px;
  height: 10px;
  -webkit-animation-delay: 2s;
          animation-delay: 2s;
  -webkit-animation-duration: 40s;
          animation-duration: 40s;
  background-color: rgba(255, 255, 255, 0.3);
}
.bg-bubbles li:nth-child(10) {
  left: 90%;
  width: 160px;
  height: 160px;
  -webkit-animation-delay: 11s;
          animation-delay: 11s;
}
@-webkit-keyframes square {
  0% {
    -webkit-transform: translateY(0);
            transform: translateY(0);
  }
  100% {
    -webkit-transform: translateY(-700px) rotate(600deg);
            transform: translateY(-700px) rotate(600deg);
  }
}
@keyframes square {
  0% {
    -webkit-transform: translateY(0);
            transform: translateY(0);
  }
  100% {
    -webkit-transform: translateY(-700px) rotate(600deg);
            transform: translateY(-700px) rotate(600deg);
  }
}

</style>