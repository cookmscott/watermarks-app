require('jimp/browser/lib/jimp');

self.addEventListener('message', function(e) {
  var jimps = [];
  for (let n = 0; n < e.data.images.length; n++) {
    jimps.push(Jimp.read(e.data.images[n]));
  }

  Promise.all(jimps).then(function(data) {
    return Promise.all(jimps);
  }).then(function(data) {
    data[0].composite(data[1],0,0);
    data[0].getBase64(Jimp.AUTO, function(err, data) {  // Add err
      self.postMessage({dataURL: data, index: e.data.index})
    });
  })
  .catch(err => {
    console.error(err);
  });      

});







