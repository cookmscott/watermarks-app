<template>
  <div>
    <!-- SUBNAV 
    <div uk-sticky>
      <nav class="uk-navbar-container uk-navbar-item body-navbar" style="z-index: 980;" uk-navbar>         
        <div class="uk-navbar-center">
          <ul class="uk-navbar-nav">
            <li>
              <button class="uk-button gallery-nav-button active-button"><i class="material-icons uk-inline">photo</i> Photos</button>
            </li>
            <li>
              <button class="uk-button gallery-nav-button"><i class="material-icons uk-inline">photo_library</i> Albums</button>
            </li>
            <li>
              <button class="uk-button gallery-nav-button"><i class="material-icons uk-inline">share</i> Sharing</button>
            </li>  
            <li>
              <button class="uk-button gallery-nav-button"><i class="material-icons uk-inline">poll</i> Activity</button>
            </li>                                                   
          </ul>
        </div>
        <div class="uk-navbar-right">         
          <a @click="scrollToTop" class="uk-icon-button uk-icon uk-margin-large-right"  uk-tooltip="title: To Top; pos: bottom" style="text-decoration: none;">
            <i class="material-icons">keyboard_arrow_up</i>
          </a>        
        </div>        
      </nav>
    </div> -->
    <!-- SUBNAV Search (pick one above or this one) -->

      <!--
      <nav class="uk-navbar-container uk-navbar-item body-navbar" style="z-index: 11;" uk-navbar>         
        <div class="uk-navbar-center">
          <form class="uk-search uk-search-default" style="width: 380px;">
              <a href="" uk-search-icon></a>
              <input class="uk-search-input search-bling" type="search" placeholder="Search Album Name...">
          </form>
        </div>
        <div class="uk-navbar-right">         
          <a @click="scrollToTop" class="uk-icon-button uk-icon uk-margin-large-right"  uk-tooltip="title: To Top; pos: bottom" style="text-decoration: none;">
            <i class="material-icons">keyboard_arrow_up</i>
          </a>        
        </div>        
      </nav>
      -->
    <!-- Search Bar -->
      <div class="body-navbar" uk-sticky="offset: 56;">
        <div class="uk-container" uk0>
          <div class="uk-grid uk-animation-slide-top-small uk-animation-fast">  
            <div class="uk-width-3-4 uk-text-center" >
              <form class="uk-search uk-search-default" style="width: 100%; margin-top: 12px; margin-bottom: 12px;">
                  <a href="" uk-search-icon></a>
                  <input class="uk-search-input search-bling" type="search" placeholder="Search Album Name...">
              </form>
            </div>
            <div class="uk-width-1-4">
              <a @click="scrollToTop" class="uk-icon-button uk-icon" uk-tooltip="title: To Top; pos: bottom" style="text-decoration: none;  margin-top: 18px; float: right;">
                <i class="material-icons">keyboard_arrow_up</i>
              </a>    
            </div>
          </div>
        </div>  
      </div>         
    <!-- Gallery -->
    <div class="uk-container uk-margin-top">    
      <div class="albums">
        <!-- Album -->
        <div>
          <div class="album-header" uk-sticky="offset: 128; bottom: true;" style="z-index: 0;">
            <div class="uk-grid" >
              <h4 class="uk-width-expand">Demo Album 1  &middot;  <span class="uk-text-small">{{images.length}} images  &middot;  12/07/2019</span> </h4>
              <div>
                  <li class="uk-margin-small-right"><a class="uk-link-text"><span class="uk-inline uk-margin-small-right uk-text-small">Share album</span><span><i class="material-icons uk-inline">send</i></span></a></li>            
              </div>                                         
            </div>
          </div>
          <div class="image-container">
            <div id="lightgallery" class="image-group" ref="imagesGroup">
              <a class="image-thumbnail-a" :data-facebook-share-url="image" :data-twitter-share-url="image" :data-pinterest-share-url="image" v-for="(image, key) in images" :key="image.id" :href="image">
                <img :id="'img'+key" class="image-thumbnail" :src="image"/>          
              </a>    
            </div>
          </div>
        </div>
        <hr class="hr-fade">
        <!-- Album -->
        <div>
          <div class="album-header" uk-sticky="offset: 128; bottom: true;"  style="z-index: 0;">
            <div class="uk-grid">
              <h4 class="uk-width-expand">Demo Album 2  &middot;  <span class="uk-text-small">{{images.length}} images</span></h4>              
              <legend><span class="uk-text-small">12/01/2018</span></legend>
            </div>
          </div>     
          <div id="lightgallery" class="image-group" ref="imagesGroup">
            <a class="image-thumbnail-a" :data-facebook-share-url="image" :data-twitter-share-url="image" :data-pinterest-share-url="image" v-for="(image, key) in images" :key="image.id" :href="image">
              <img :id="'img'+key" class="image-thumbnail" :src="image"/>          
            </a>    
          </div>      
        </div>
      </div>
    </div>

    <!-- Offcanvas Album Activity -->
    <div id="offcanvas-album-activity" class="uk-light" uk-offcanvas="flip: true">
        <div class="uk-offcanvas-bar uk-light">
            <button class="uk-offcanvas-close" type="button" uk-close></button>

            <legend class="uk-legend"><i class="material-icons uk-inline">photo_library</i> Demo Album 1  &middot;  <span class="uk-text-small uk-text-muted">{{images.length}} images</span> &middot; <span class="uk-text-small uk-text-muted">12/07/2018</span></legend>
            <hr>

            <timeline-gallery v-for="item in timeline" v-bind:key="item.id" :item="item"></timeline-gallery>
            <!-- ACCORDIAN -->          
            <ul uk-accordion="multiple: true">
                <li class="uk-open">
                  <a class="uk-accordion-title uk-text-muted" href="#">Your Mark</a>
                  <div class="uk-accordion-content">
                      <p>This watermark will be saved to My Marks and can be used in the Apply mode. </p>
                  </div>
                  <hr>
                </li>
            </ul>
        </div>
    </div>
  </div>
</template>

<script>
import SidebarGallery from './SidebarGallery.vue'
import TimelineGallery from './TimelineGallery.vue'

import 'lightgallery.js';
import 'lg-thumbnail.js';
import 'lg-zoom.js';
import 'lg-share.js';


  export default {
    name: 'Gallery',
    components: {
    'sidebar-gallery': SidebarGallery,
    'timeline-gallery': TimelineGallery
    },    
    data () {
      return {

            timeline: [
                {
                    id: 4,
                    imageName: 'Beautiful Image',
                    imageLiked: true,
                    imageComment: 'Love it!',
                    changedOn: '24. Sep 14:48',
                    feedbackFrom: ['Sarah Lee']
                },
            ],

        images: [
          'https://images.unsplash.com/photo-1550612159-5730f34e4fc0?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=60',
          'https://images.unsplash.com/photo-1550658511-1ed05e6ac16c?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=60',
          'https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=60',
          'https://images.unsplash.com/photo-1550746566-eed1e3bc3a3b?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=60',
          'https://images.unsplash.com/photo-1550742101-a492319db3f5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=60',
          'https://images.unsplash.com/photo-1550720590-0963d5d0d031?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=60',
          'https://images.unsplash.com/photo-1550719888-ffef4f5b476e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=60',
          'https://images.unsplash.com/photo-1550647512-8b8a24d4f646?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=60',
          'https://images.unsplash.com/photo-1550726570-5d88e3969025?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=60',
          'https://images.unsplash.com/photo-1550664255-94d114340500?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=60',
          'https://images.unsplash.com/photo-1550593802-08de396435da?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=60',
          'https://images.unsplash.com/photo-1550622349-3e3b7a29d6ec?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=60',
          'https://images.unsplash.com/photo-1550719888-ffef4f5b476e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=60',        
          'https://images.unsplash.com/photo-1550612159-5730f34e4fc0?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=60',
          'https://images.unsplash.com/photo-1550658511-1ed05e6ac16c?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=60',
          'https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=60',
          'https://images.unsplash.com/photo-1550746566-eed1e3bc3a3b?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=60',
          'https://images.unsplash.com/photo-1550742101-a492319db3f5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=60',
          'https://images.unsplash.com/photo-1550720590-0963d5d0d031?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=60',
          'https://images.unsplash.com/photo-1550719888-ffef4f5b476e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=60',
          'https://images.unsplash.com/photo-1550647512-8b8a24d4f646?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=60',
          'https://images.unsplash.com/photo-1550726570-5d88e3969025?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=60',
          'https://images.unsplash.com/photo-1550664255-94d114340500?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=60',
          'https://images.unsplash.com/photo-1550593802-08de396435da?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=60',
          'https://images.unsplash.com/photo-1550622349-3e3b7a29d6ec?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=60',
          'https://images.unsplash.com/photo-1550719888-ffef4f5b476e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=500&q=60'        
          ]
      }
    },
    methods: {    
      scrollToTop() {
          window.scrollTo(0,0);
      }      
    },
    mounted() {
      //
      lightGallery(document.getElementById('lightgallery'), {
          thumbnail:false,
          progressBar: true,
          zoom: true,
          mousewheel: true
      });  

      // Add watcher for screen resize, only fire actual dom updates until user finishes resizing
      var resizeId;
      window.addEventListener('resize', () => {
        clearTimeout(resizeId);
        resizeId = setTimeout(doneResizing, 500);
      });

      var doneResizing = () => {
        console.log('resizing')
        var albumWidth = this.$refs.imagesGroup.offsetWidth
        var albumLength = this.$refs.imagesGroup.childElementCount
        var imageWidth = []
        for (var i = 0; i < albumLength; i++) {
          var tmpImg = document.getElementById('img' + i)
          tmpImg.classList.remove('standAloneImg');
          console.log('tmpImg: ', tmpImg.width, ' albumWidth: ', albumWidth)
          if (Math.abs(tmpImg.width - albumWidth) < 40) {
            // set css property for any el that makes it here (this means they are in the last row and shouldn't scale width of screen)
            tmpImg.classList.add('standAloneImg');
          }
        }
      }

     doneResizing();

    }
  }
</script>

<style scoped>
  .uk-offcanvas-bar {
    width: 40vw;
  }

  .uk-link-text {
    text-decoration: none;
  }

  .search-bling {
    background: rgb(255, 255, 255) !important;
    border-radius: 8px;
    height: 48px;
    border: none !important;
  }

  .search-bling:focus, select {
    box-shadow: 0 1px 2px 0 rgba(60,64,67,0.302), 0 1px 3px 1px rgba(60,64,67,0.149);
  }

  .uk-badge {
    background-image: linear-gradient(to top, #f77062 0%, #fe5196 100%);
  }

  .uk-badge-zero {
    background: rgba(0,0,0,0);
    border: 1px solid #999999;
    color: gray;
  }

  .image-container {
    box-shadow: -8px 0px 0px 0px #E4E4E4, -9px 0px 0px 0px rgba(0, 0, 0, 0.1), -10px 0px 0px 0px rgba(255, 255, 255, 0.3); 
  }

  .image-group {
    display: flex;
    flex-wrap: wrap;
  }

  .image-group a {
    display: flex;
    flex-grow: 1;
  }

  .image-thumbnail {
    height: 200px;
    object-fit: cover;
    flex-grow: 1;
    margin: 2px;
}

  .album-header {
    background: #E4E4E4;
  }

  .albums .uk-active {
      box-shadow: 0 14px 28px -10px rgba(0,0,0,0.35), 0 10px 10px -10px rgba(0,0,0,0.32) !important
  }

  .uk-sticky-fixed {
    margin: 0 0 0 0; 
    
  }

  .standAloneImg {
    flex-grow: 0;
  }

  @media only screen and (max-width: 680px) {
    .standAloneImg {
      flex-grow: 0;
      height: 100%;
      width: 100%;
      object-fit: contain;
    }
  }  

  .hr-fade {
    margin: 20px 0 30px 0;
    border: 0;
    height: 0;
    border-top: 1px solid rgba(0, 0, 0, 0.1);
    border-bottom: 1px solid rgba(255, 255, 255, 0.3);    
  }

  .body-navbar {
    background: #E4E4E4;
    z-index: 1;
  }

  .gallery-nav-button { 
    border-radius: 3px;
      margin-right: 14px;
      background-color: #ffffff;
      text-transform: none;
      color: #5F6368;
      box-shadow: 0 2px 2px 0 rgba(150, 150, 150, 0.14), 0 3px 1px -2px rgba(150, 150, 150, 0.14), 0 1px 5px 0 rgba(150, 150, 150, 0.14);      
  }
  .gallery-nav-button:focus, .gallery-nav-button:hover {
      background-color: #28a5f5;
      color: #fff;
      
  }    

  .active-button {
    box-shadow: 
    inset 0 -3px 0 0 #28a5f5,0 2px 2px 0 rgba(150, 150, 150, 0.14), 0 3px 1px -2px rgba(150, 150, 150, 0.14), 0 1px 5px 0 rgba(150, 150, 150, 0.14);      
    color: #5F6368;
    font-weight: bold;
  }

</style>