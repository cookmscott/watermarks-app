<template>
  <div class="uk-offcanvas-bar scroller">
    <button class="uk-offcanvas-close" type="button" uk-close></button>
    <form class="uk-form-stacked uk-margin-medium">
      <legend class="uk-legend">Export Settings</legend>
      <hr>
      <!-- ACCORDIAN -->
      <ul uk-accordion="multiple: true">
        <!-- RENAME -->
        <li>
          <a class="uk-accordion-title uk-text-muted" v-bind:style="{ color: activeColor}" href="#">Rename</a>
          <div class="uk-accordion-content">
            <toggle-button class="uk-float-right " v-model="renameSlider" color="#2dde98" :disabled="true" :height="16" :width="40" :sync="true" :labels="true"/>
            <label class="uk-form-label uk-text-muted" for="form-stacked-text">File Name:</label>                  
            <div class="uk-form-controls">
                <input class="uk-input uk-form-small" id="form-horizontal-text" ref="fileNameTextBox" autocomplete="off" v-model="choosenFileName" type="text" placeholder="File Name...">
            </div>
            <label class="uk-form-label uk-margin-left uk-margin-small-top uk-margin-bottom" for="form-horizontal-text"><i><span class="uk-text-muted">Ex:</span> {{ formattedFileNameExample }}</i></label>
            <label class="uk-form-label uk-text-muted" for="form-stacked-text">Snippets (click to add)</label>
            <table class="uk-table uk-table-small uk-table-hover uk-width-3-3 uk-text-small uk-text-muted uk-margin-remove" style="border: 1px solid rgba(255,255,255,.2);">
                <tbody>                        
                    <tr @click="addSnippet('{{filename}}')">
                        <td><span v-pre>{{filename}}</span></td>
                        <td>File Name</td>
                    </tr>
                    <tr @click="addSnippet('{{date}}')">
                        <td><span v-pre>{{date}}</span></td>
                        <td>Current Date</td>
                    </tr>
                    <tr @click="addSnippet('{{n}}')">
                        <td><span v-pre>{{n}}</span></td>
                        <td>File Number</td>
                    </tr>
                    <tr @click="addSnippet('{{totaln}}')">
                        <td><span v-pre>{{totaln}}</span></td>
                        <td>Total Num Files</td>
                    </tr>                          
                </tbody>
            </table>
            <label class="uk-form-label uk-text-muted uk-margin-top" for="form-stacked-text">Folder Name:</label>                  
            <div class="uk-form-controls">
                <input class="uk-input uk-form-small" id="form-horizontal-text" autocomplete="off" v-model="choosenFolderName" type="text" placeholder="Watermark Photos">
            </div>            
          </div>
          <hr>
        </li>        
        <li>
          <a class="uk-accordion-title uk-text-muted" href="#">Resize</a>
          <div class="uk-accordion-content">
            <!-- DISABLE RESIZE -->
            <label v-if="globalSessionInfo.compressOnImport == true" class="uk-form-label uk-text-muted">Images have already been resized on import.</label>
            <div v-else class="resizeAccordian"> 
              <!-- SIZE -->
              <div class="uk-margin">
                <label class="uk-form-label" for="form-horizontal-text">Size:</label>
                <div class="uk-flex">
                  <div class="uk-form-controls">
                    <input class="uk-input uk-form-small" id="form-horizontal-text" type="text" placeholder="... px">
                  </div>
                  <div class="uk-form-controls uk-margin-small-left uk-margin-auto-vertical">
                    <a href="" uk-icon="lock"></a>
                  </div>
                  <div class="uk-form-controls uk-margin-small-left">
                    <input class="uk-input uk-form-small" id="form-horizontal-text" type="text" placeholder="... px">
                  </div>
                </div>
              </div>
              <!-- PRESET -->
              <div class="uk-margin">
                <label class="uk-form-label" for="form-horizontal-text">Preset:</label>
                <div uk-form-custom="target: true" class="uk-form-custom">
                  <select>
                    <option value="">Select...</option>
                    <option value="1">Option 01</option>
                    <option value="2">Option 02</option>
                    <option value="3">Option 03</option>
                    <option value="4">Option 04</option>
                  </select>
                  <span class="uk-select uk-form-small uk-form-width-medium">Original Photo Quality</span>
                </div>
              </div>
              <!-- QUALITY -->
              <div class="uk-margin">
                <label class="uk-form-label" for="form-horizontal-text">Quality:</label>
                <div class="uk-flex">
                  <div class="uk-width-2-3 uk-margin-auto-vertical">
                    <vue-slider ref="vueSlider" v-model="qualityValueSlider" :tooltip="'none'"></vue-slider>
                  </div>
                  <div class="uk-width-1-3 uk-margin-left">
                    <input class="uk-input uk-form-width-xsmall uk-form-small" type="text" v-model="qualityValueSlider"><span>%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <hr>
        </li>        
        <!-- FILE TYPE -->
        <li>
          <a class="uk-accordion-title uk-text-muted" href="#">File Type</a>
          <div class="uk-accordion-content">
            <div class="uk-flex uk-flex-center">
              <a :class="['file-type-export', {'file-type-active': this.choosenFileType === 'jpg'}]" @click="choosenFileType = 'jpg'">
                <div class="uk-padding-small">
                  <img src="/img/illustrations/file_types/jpg_icon.png" width="50px">
                </div>
              </a>
              <a :class="['file-type-export', {'file-type-active': this.choosenFileType === 'png'}]" @click="choosenFileType = 'png'">
                <div class="uk-padding-small">
                  <img src="/img/illustrations/file_types/png_icon.png" width="50px">
                </div>
              </a>
              <a :class="['file-type-export', {'file-type-active': this.choosenFileType === 'bmp'}]" @click="choosenFileType = 'bmp'">
                <div class="uk-padding-small">
                  <img src="/img/illustrations/file_types/bmp_icon.png" width="50px">
                </div>
              </a>              
            </div>
          </div>
          <hr>
        </li>
      </ul>
      <!-- Upload to Cloud Toggle -->
      <table @click="uploadToCloudToggleFunc" class="uk-table uk-table-small uk-table-hover uk-width-3-3 uk-text-small uk-text-muted uk-margin-remove noselect" style="cursor: pointer;">
        <tbody>                        
            <tr>
              <td><i class="material-icons uk-inline">cloud_upload</i> Upload to Cloud Gallery </td>
              <td><toggle-button class="uk-float-right " v-model="uploadToCloud" color="#2dde98" :disabled="false" :height="16" :width="34" :sync="true" :labels="false"/></td>
            </tr>                    
        </tbody>
      </table> 
      <div v-show="uploadToCloud">
        <label class="uk-form-label uk-text-muted uk-margin-top" for="form-stacked-text">Album Name:</label>                  
        <div class="uk-form-controls">
            <input :class="['uk-input uk-form-small', {'highlight-red': highlightRed}]" id="form-horizontal-text" autocomplete="off" v-model="choosenAlbumName" type="text" placeholder="Untitled">            
        </div>
      </div>        

      <!--
      <a @click="uploadToCloudToggleFunc" style="text-decoration: none !important;">
        <div uk-grid>
          <div class="uk-text-small uk-text-muted">
            <i class="material-icons uk-inline">cloud_upload</i> Upload to Cloud Gallery 
          </div>
          <div class="uk-width-expand">
            <toggle-button class="uk-float-right " v-model="uploadToCloud" color="#2dde98" :disabled="false" :height="16" :width="34" :sync="true" :labels="false"/>          </div>        
        </div>      
      </a>
      -->

      <!-- Export Multi -->
      <a v-if="globalImages.uploadedImages.length > 1" @click.prevent="exportImagesStart" class="uk-button uk-button-danger uk-margin uk-width-1-1" style="border-radius: 2px;" :disabled="exportText === 'Exporting'">
        <b>{{ exportText }} &nbsp; <span v-if="exportText === 'Exporting'" uk-spinner="ratio: 0.6"></span></b>
      </a>
      <!-- Export Single -->
      <a v-else @click="singleImageDownload" id="single-image"  class="uk-button uk-button-danger uk-margin uk-width-1-1" style="border-radius: 2px;">
        <b>{{ exportText }}</b>
      </a>   
      <!-- Queue Count Footer -->
      <p class="uk-margin-remove uk-padding-remove uk-text-small uk-text-muted uk-text-center">
        <i>Queue: {{globalImages.uploadedImages.length}} images in {{choosenFileType}}.</i>
      </p>
    </form>

      <!-- User Modal for soliciting feedback -->
      <div id="export-feedback-modal" uk-modal>
        <div class="uk-modal-dialog uk-modal-body uk-padding-small uk-margin-auto-vertical">
          <button class="uk-modal-close-default" type="button" uk-close></button>
            <div class="uk-modal-header">
                <div class="uk-modal-title uk-text-default uk-text-center">Feedback <i class="material-icons" style="font-size: 36px; vertical-align: middle; color: #11bb77">assignment</i></div>
            </div>
            <div class="resize-modal-body uk-padding-large">
                <p style="font-size: 20px;">Your feedback matters!</p>
                <p>Please take a second to provide feedback so we can make this app the best it can be.</p>
                <div class="uk-margin">
                    <textarea class="uk-textarea" rows="3" placeholder="Provide feedback..." v-model="feedbackComment"></textarea>
                </div>
                <div class="uk-margin">                
                </div>                
                <!-- Rating -->
                <div class="uk-text-center" style="transform: scale(1.7);"><rate :length="5" value="0" @after-rate="submitRating"/></div>
                <div class="uk-text-center uk-margin-top">
                  <span v-if="feedbackRating > 3"><i>Thanks!</i> 😊🎉</span>
                  <span v-if="feedbackRating <= 3 && feedbackRating > 0">Thank you for the feedback. 👍</span>
                  <span v-if="feedbackRating === 0"></span>
                </div>
                
            </div>
            <div class="uk-modal-footer uk-modal-footer-edit uk-text-right"> 
                <button class="uk-button uk-button-default uk-modal-close" type="button">Cancel</button> 
                <button @click="submitFeedback()" class="uk-button uk-button-primary uk-margin-small-left">Submit</button> 
            </div> 
            
        </div>
      </div>         
  </div>
</template>

<script>
  import Vue from 'vue'

  // NPM Modules 
  import JSZip from 'jszip'
  import vueSlider from 'vue-slider-component'  
  import UIkit from 'uikit'
  import firebase from 'firebase'
  import rate from 'vue-rate';  
  Vue.use(rate)

  var FileSaver = require('file-saver');

  export default {
    name: 'export-apply',
    components: {
      
    },   
    data() {
      return {   
        exportText: 'Export',
        choosenFileName: '',
        choosenFolderName: '',
        choosenAlbumName: '',
        renameSlider: false,
        activeColor: null,
        choosenFileType: 'jpg',
        qualityValueSlider: 100,
        uploadToCloud: false,
        highlightRed: false,
        feedbackRating: 0,
        feedbackComment: '',
      }
    },
    methods: {
      exportImagesStart() {
        var me;
        me = this;

        // Effectively using this as "status" and also for button control
        this.exportText = 'Exporting'

        // Progress Bar Start
        this.startProgress()
        
        // If user is not logged in, create temp account to track their actions
        if (this.globalSessionInfo.currentUser.isLoggedIn === false) {
          firebase.auth().signInAnonymously().catch(function(error) {
            // Handle Errors here.
            var errorCode = error.code;
            var errorMessage = error.message;
            console.log(errorCode, errorMessage)
            
            // ...
          });    
        }
    
        // delaying export process to give vue time to change DOM
        setTimeout(() => {
          me.$notify({
              title: 'Exporting ',
              group: 'exporting',
              data: {length: me.globalImages.uploadedImages.length},
              duration: 100000
          });   

          this.exportImagesProcess()
        }, 100)

        // Start Upload
        if (this.uploadToCloud) {
          this.uploadImageProcess()
        }
      },
      uploadImageProcess() {
        var me;
        me = this;

        // FIREBASE
        let userId = firebase.auth().currentUser.uid;   
        let albumRef = firebase.firestore().collection('gallery').doc(userId).collection('albums');
        let albumRefDocId 
        let today = new Date();
        let storage = firebase.storage()              
        
        // Check if Album Name is null
        if (this.choosenAlbumName === null || this.choosenAlbumName === '') {
          this.highlightRed = true;
          this.choosenAlbumName = 'Untitled'
        } else {
            this.highlightRed = false;
        }


        // Create album Ref and add album to Firestore
        albumRef.add({
            albumName: me.choosenAlbumName,
            createdOn: today.toISOString().substring(0, 10),
            createdOnPrecise: today.toISOString(),
            images: []
        }).then(function(docRef) {
          albumRefDocId = docRef.id
          console.log("Album created with ID: ", docRef.id);
          // Now that Firestore album is created... start Storage upload
          uploadIterator()             
        })
        .catch(function(error) {
          console.error("Error adding document: ", error);
        });         

        //Get files  
        async function uploadIterator() {
          // Start Upload Notification
          Vue.set(me.globalSessionInfo, 'uploadingImageIndex', 0)  
          me.$notify({
              title: 'Uploading',
              group: 'uploading',
              duration: 100000,
              data: {length: me.globalImages.uploadedImages.length}
          });                                 
          
          var imageNumberArray = Array.apply(null, {length: me.globalImages.uploadedImages.length}).map(Number.call, Number) //makes simple array [0,1,2,...]      
          for (let i of imageNumberArray) {
              if (me.globalImages.uploadedImages[i].dataURL) {
                var imageBlobURL = me.globalImages.uploadedImages[i].dataURL;
              } else {
                var imageBlobURL = me.globalImages.uploadedImages[i].thumbnailURL;
              }
              
              let imageFileName = me.formattedFileName(i)                    

              let blob = await fetch(imageBlobURL).then(r => r.blob());
              await uploadAsyncImage(blob, imageFileName, i);     
              
              // if we finished our loop ... we're done :) 
              if (i === imageNumberArray.slice(-1)[0]) {
                me.$notify({
                  group: 'uploading',
                  clean: true,
                });

                me.$notify({
                  title: 'Upload Complete <svg class="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52"><circle class="checkmark__circle" cx="26" cy="26" r="25" fill="none"/><path class="checkmark__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/></svg>',
                  text: 'Successfully Uploaded',
                  group: 'uploadComplete',
                  type: 'success',
                  duration: 1000
                }); 
              }
          }
        }          
        
        //Handle waiting to upload each file using promise
        async function uploadAsyncImage(blob, imageFileName, i) {
            //Upload file
            var uploadTask = firebase.storage().ref('user/' + userId + '/images/' + albumRefDocId + '/' + imageFileName).put(blob);
            await uploadTask

            // Register three observers:
            // 1. 'state_changed' observer, called any time the state changes
            // 2. Error observer, called on failure
            // 3. Completion observer, called on successful completion
            uploadTask.on('state_changed', function(snapshot){
              // Observe state change events such as progress, pause, and resume
              // Get task progress, including the number of bytes uploaded and the total number of bytes to be uploaded
              var progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
              // console.log('Upload is ' + progress + '% done');
              switch (snapshot.state) {
                case firebase.storage.TaskState.PAUSED: // or 'paused'
                  // console.log('Upload is paused');
                  break;
                case firebase.storage.TaskState.RUNNING: // or 'running'
                  // console.log('Upload is running');
                  break;
              }
            }, function(error) {
              // Handle unsuccessful uploads
            }, function() {
              // Handle successful uploads on complete
              Vue.set(me.globalSessionInfo, 'uploadingImageIndex', i) 
              // For instance, get the download URL: https://firebasestorage.googleapis.com/...
              uploadTask.snapshot.ref.getDownloadURL().then(function(downloadURL) {
                // console.log('File available at', downloadURL);
                // Add downloadURL to Firestore ablum.images array
                albumRef.doc(albumRefDocId).update({
                  images: firebase.firestore.FieldValue.arrayUnion(downloadURL),
                  documentId: albumRefDocId
                })                   
              });
            });
        }          
      },      
      exportImagesProcess() {
        //. NOTE: this is for download of multiple files
        var me;
        var me = this;
        let fn = '';

        var zip = new JSZip();    

        /* BASE 64
        // image must be pure Base64, not dataURL representation 
        for (let i = 0; i <  this.globalImages.uploadedImages.length; i++) {
          // user selected watermark if dataURL is populated:
          if (this.globalImages.uploadedImages[i].dataURL) {
            zip.file(this.formattedFileName(i), this.globalImages.uploadedImages[i].dataURL.replace(/^data:image\/[a-z]+;base64,/, ""), {base64: true});
          } else {
            zip.file(this.formattedFileName(i), this.globalImages.uploadedImages[i].thumbnailURL.replace(/^data:image\/[a-z]+;base64,/, ""), {base64: true});
          }
          
        }
        */

        // blob
        for (let i = 0; i <  this.globalImages.uploadedImages.length; i++) {
          // user selected watermark if dataURL is populated:
          if (this.globalImages.uploadedImages[i].dataURL) {
            var exportImage = this.globalImages.uploadedImages[i].dataURL
          } else {
            var exportImage = this.globalImages.uploadedImages[i].thumbnailURL
          }

          function urlToPromise(url) {
          return new Promise(function(resolve, reject) {
              JSZipUtils.getBinaryContent(url, function (err, data) {
                  if(err) {
                      reject(err);
                  } else {
                      resolve(data);
                  }
              });
            });
          }
          zip.file(me.formattedFileName(i), urlToPromise(exportImage), {binary:true});
        }

   

        // set default folder name if not set by user
        if (this.choosenFolderName === '' || this.choosenFolderName === null) {
          this.choosenFolderName = 'Watermark Photos'
        }

        zip.generateAsync({type:"blob"})
        .then(function(content) {
            // see FileSaver.js
            FileSaver.saveAs(content, me.choosenFolderName + ".zip");
            return me.exportImagesFinished()
        });        
              
      },
      singleImageDownload() {
        /* little obfuscated here.. but Chrome has a limit on href length in an anchor tag so putting dataURL in it causes
        chrome to throw a "Failed - Network Error".. way around this is to swap out the href to an ObjectURL (which is much shorter)
        Below loads the image into a canvas, exports as blob, when blob is loaded, sets href = blob then programatically click link to download
        */

       /* UPDATE
       I may not need to do this at all ! because I updated import to store blobs instead of dataURL... so no need to convert. Scott is smart. 
       */

     
        var me;
        me = this;
         /*
        if (me.globalImages.uploadedImages[0].properties.isScaled || me.globalImages.uploadedImages[0].dataURL) {
          var canvas = document.createElement("canvas");
          var ctx = canvas.getContext('2d');

          // create a new image object
          var img = new Image();

          // once image loads draw it to canvas
          img.onload = function () {
            //draw background image
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);


            canvas.toBlob(function(blob) {
              var newImg = document.createElement('img'),
              url = URL.createObjectURL(blob);

              // when object url is exported and avail in new image, save it
              newImg.onload = function() {                
                var link = document.createElement('a');
                link.href = url;
                link.download = me.formattedFileName(0);
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                me.exportImagesFinished()
                // no longer need to read the blob so it's revoked
                console.log('should have downloaded')
                URL.revokeObjectURL(url);
              };
              newImg.src = url;

            }, 'image/jpeg', me.qualityValueSlider);
          }; 

          if (me.globalImages.uploadedImages[0].dataURL) {
            img.src = me.globalImages.uploadedImages[0].dataURL;  
          } else {
            img.src = me.globalImages.uploadedImages[0].thumbnailURL;
          }
        } else {              
          var link = document.createElement('a');
          link.href = me.globalImages.uploadedImages[0].thumbnailURL;;
          link.download = me.formattedFileName(0);
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          this.exportImagesFinished()
        }
        */
      
        var img = new Image();
        if (me.globalImages.uploadedImages[0].dataURL) {
          img.src = me.globalImages.uploadedImages[0].dataURL;  
        } else {
          img.src = me.globalImages.uploadedImages[0].thumbnailURL;
        }        

        img.onload = function () {
          var link = document.createElement('a');
          link.href = img.src;
          link.download = me.formattedFileName(0);
          document.body.appendChild(link);
          link.click(); 
          document.body.removeChild(link);
          this.exportImagesFinished()
        }

      },
      exportImagesFinished() {
        // clean up notifications
        this.$notify({
          group: 'exporting',
          clean: true          
        })

        // export complete notification
        this.$notify({
          title: 'Export Complete <svg class="checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52"><circle class="checkmark__circle" cx="26" cy="26" r="25" fill="none"/><path class="checkmark__check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/></svg>',
          text: 'Successfully Exported',
          group: 'loaded',
          type: 'success',
          duration: 3000
        });  

        // set export status back
        this.exportText = 'Export'

        // progress bar finish
        this.finishProgress()

        this.promptFeedback()
      },
      promptFeedback() {
        // Ask for feedback for 1 in 5 users
        let randLikely = Math.floor(Math.random() * 2);
        let randUnlikely = Math.floor(Math.random() * 1);

        let userId = firebase.auth().currentUser.uid;   
        var docRef = firebase.firestore().collection('feedback').doc(userId);

        // use "openFeedbackModal" to openFeedbackModal
        let openFeedbackModal = UIkit.modal('#export-feedback-modal', {bgClose:false, bgEsc:false}).show();    

        docRef.get().then(function(doc) {          
            if (doc.exists) {
                if (doc.data().rating || doc.data().comment) {
                  // user has already submitted rating, ask for new rating occasionally
                  if (randUnlikely == 1) {
                    openFeedbackModal
                  } else {
                    return
                  }
                }
            } else {
              // prompt likely feedback as user has not provided any
              if (rand === 1) {
                openFeedbackModal
              }                
            }
        }).catch(function(error) {
            console.log("Error getting document:", error);
        });


        
      },
      submitFeedback() {
        var me;
        me = this;

        // Save mark to firebase                
        let userId = firebase.auth().currentUser.uid;   
        let fbRef = firebase.firestore().collection('feedback').doc(userId).collection('items').doc();       

        var today = new Date();           

        fbRef.set({
          comment: this.feedbackComment.slice(0, 500),
          rating: this.feedbackRating,
          createdOn: today.toISOString().substring(0, 10),
          userAnonymous: me.globalSessionInfo.currentUser.isAnonymous   
        }) 
        .then(function() {
            // Close Modal
            UIkit.modal('#export-feedback-modal').hide() // only works sometimes because vue keeps stealing the DOM
            console.log("Rating and Comment accepted!");
        })
        .catch(function(error) {
            console.error("Error writing feedback: ", error);
        });  
        
      },
      submitRating(rate) {
        // This controls happy text under the rating
        this.feedbackRating = rate;
        
        var me;
        me = this;

        // is user logged in
        if (firebase.auth().currentUser) {
          // Save mark to firebase                
          let userId = firebase.auth().currentUser.uid;   
          let fbRef = firebase.firestore().collection('feedback').doc(userId).collection('items').doc();

          var today = new Date();
          fbRef.set({
              rating: this.feedbackRating,
              createdOn: today.toISOString().substring(0, 10),
          })
          .then(function() {
              console.log("Rating accepted!");
          })
          .catch(function(error) {
              console.error("Error writing feedback: ", error);
          });  
        } 

      },
      startProgress () {
          this.$Progress.start()
      },
      setProgress (num) {
          this.$Progress.set(num)
      },
      increaseProgress (num) {
          this.$Progress.increase(num)
      },
      decreaseProgress (num) {
          this.$Progress.decrease(num)
      },
      finishProgress () {
          this.$Progress.finish()
      },
      failProgress () {
          this.$Progress.fail()
      },
      addSnippet(value) {
        this.choosenFileName = this.choosenFileName + value
      },
      formattedFileName: function(i) {
        if (this.choosenFileName) {
          var funcVar;
          funcVar = this.choosenFileName 

          if (funcVar.includes('{{filename}}')) {
            let strSwap = this.globalImages.uploadedImages[i].fileName.replace(/\.[^/.]+$/, "")
            funcVar = funcVar.replace('{{filename}}', strSwap)
          } 
          
          if (funcVar.indexOf('{{n}}') === -1 && funcVar.indexOf('{{filename}}') === -1) {
            // If no uniqueness in filename, add enumerator
            funcVar = funcVar + '-' + '{{n}}'
          }

          if (funcVar.includes('{{date}}')) {
            let today = new Date();
            today = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
            funcVar = funcVar.replace('{{date}}', today)
          } 

          if (funcVar.includes('{{n}}')) {
            funcVar = funcVar.replace('{{n}}', i+1)
          }

          if (funcVar.includes('{{totaln}}')) {
            funcVar = funcVar.replace('{{totaln}}', this.globalImages.uploadedImages.length)
          }
          
          if (funcVar) {
            return funcVar + '.' + this.choosenFileType
          }
        } else {
            return this.globalImages.uploadedImages[i].fileName 
          }

      },
      uploadToCloudToggleFunc() {   
        let me;
        me = this;         
        
        

        
        if (this.globalSessionInfo.currentUser.isLoggedIn) {
          // Update toggle to true or false
          this.uploadToCloud = (this.uploadToCloud === false) ? true : false;
          // Update button text
          this.exportText = (this.uploadToCloud === true) ? 'Export and Upload' : 'Export'
        } else {
          // popup saying you should create account
          UIkit.modal.confirm('<i class="material-icons uk-inline" style="color: #11bb77; font-size: 48px;">person_add</i> <b>Create an account?</b><hr> You must have an account to save images to your personal Gallery.<br><br> Click "Ok" to create an account or "Cancel" to continue without saving to the cloud.')
          .then(function () {
              me.$router.push('register')
          }, function () {
              me.saveSuccessful()
          });   
        }
        
      }      
    },
    filters: {  
      addExtension: function (value) {
        if (!value) return ''
        value = value.toString()
        return value + '.jpg'
      }
    },    
    computed: {
      formattedFileNameExample: function() {
        var funcVar;
        funcVar = this.choosenFileName

        if (funcVar.includes('{{filename}}')) {
          let strSwap = this.globalImages.uploadedImages[0].fileName.replace(/\.[^/.]+$/, "")
          funcVar = funcVar.replace('{{filename}}', strSwap)
        } 
        
        if (funcVar.includes('{{date}}')) {
          let today = new Date();
          today = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
          funcVar = funcVar.replace('{{date}}', today)
        } 

        if (funcVar.includes('{{n}}')) {
          funcVar = funcVar.replace('{{n}}', '1')
        }

        if (funcVar.includes('{{totaln}}')) {
          funcVar = funcVar.replace('{{totaln}}', this.globalImages.uploadedImages.length)
        }
        
        if (funcVar) {
          return funcVar + '.' + this.choosenFileType
        }
      }
    },
    watch: {
      'choosenFileName': function() {
          if (this.choosenFileName) {
            this.renameSlider = true;
            this.activeColor = '#11BB77 !important';
          }

          if (this.choosenFileName === "") {
            this.renameSlider = false;
            this.activeColor = ''
          }

          this.$refs.fileNameTextBox.focus();
      }      
    }
  }
</script>

<style scoped>
  .file-type-export {
    background: rgba(146, 146, 146, 0.6);
    border-bottom: 2px solid transparent;
  }

  .file-type-export:hover {
    background: rgba(146, 146, 146, 0.8);
    border-bottom: 2px solid #EAB126;
  }

  .file-type-active {
    transition: background-color 0.4s ease;
    background-color: #11bb77;
    pointer-events: none;
  }
</style>
