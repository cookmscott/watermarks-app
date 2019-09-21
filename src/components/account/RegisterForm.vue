 <template>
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
        passwordConfirm: ''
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
          .then(function(data){
            
            const user = data.user
            const userId = user.uid;

            console.log(userId)

            // Notify successful
            UIkit.notification({message: '<i class="material-icons uk-inline wm-green2">how_to_reg</i> Account created.', pos: 'bottom-center'})            
            
            // If user just created an account, save their watermark
            if (me.globalMarks.savedMarks.length > 0) {
              var tempSavedMarks = me.globalMarks.savedMarks
              /* save wm's to variable because when new user is created function refreshWatermarks() is called 
              which clears all watermarks and refreshes them... so in this case:
              1.) user creates new account
              2.) after account created, onAuthStateChanged() fires which clears out local wm's
              2.1) there's nothing in firestore yet so wm local will get updated to blank
              3) we upload all wm's saved in variable 
              4) uploading to this users account will trigger marksRef.onSnapshot which will download firestore wm locally */
              
              async function firebaseSaveWM() {
                // Save mark to firebase                
                let wmRef = firebase.firestore().collection('watermarks').doc(userId).collection('marks'); 
                let storage = firebase.storage(); console.log(storage)                 
                let numMarks = Array.apply(null, {length: tempSavedMarks.length}).map(Number.call, Number) //makes simple array [0,1,2,...]
                
                for (const pos of numMarks) {
                  console.log('currently saving watermark: ', tempSavedMarks[pos].name )
                  // 1) Add watermark json to Firestore and get document reference
                  const addWmToStore = wmRef.add(tempSavedMarks[pos]);
                  const docRef = await addWmToStore;
                  docRef.update({documentId: docRef.id})
                  tempSavedMarks[pos].documentId = docRef.id; 

                  // 2) Now that we have docRef, put png and svg in Firebase Storage
                  const putPNG = storage.ref('user/' + userId + '/watermarks/' + docRef.id + '.png').putString(tempSavedMarks[pos].png, 'data_url')
                  const putSVG = storage.ref('user/' + userId + '/watermarks/' + docRef.id + '.svg').putString(tempSavedMarks[pos].svg)       

                  const uploadTasks = [putPNG, putSVG].map(task => {
                      return task
                  })     
                  const uploadTasksComplete = await Promise.all(uploadTasks) 
                  
                  // png
                  const url = await uploadTasksComplete[0].metadata.ref.getDownloadURL()
                  wmRef.doc(docRef.id).update({png: url})

                  // svg
                  const url2 = await uploadTasksComplete[1].metadata.ref.getDownloadURL()
                  wmRef.doc(docRef.id).update({svg: url2})
                }               
              }
              firebaseSaveWM() 
            }
            
            // Start export if user created account after prompt from clicking "Export"
            console.log('above emit')
            if (me.$parent.registerSource==='export') {
              console.log('parent said export so do bus stuff')
              me.$root.$emit('eventBusStartExport');
            }

            // Send Email verification
            // let user = firebase.auth().currentUser;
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
        dataURI = canvas.toDataURL('image/jpeg', 0.70);
        canvas = null;
        return dataURI;
      }      
    }
  }
</script>

<style scoped>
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
</style>