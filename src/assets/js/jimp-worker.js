require('jimp/browser/lib/jimp');

self.addEventListener('message', function(e) {
    Jimp.read(e.data.imageBuffer)
    .then(image => {
        return image
            .resize(Number(e.data.maxWidth), Jimp.AUTO) // resize
            .quality(Number(e.data.quality)) // set JPEG quality
            .getBase64(Jimp.AUTO, function (err, src) {
                self.postMessage({dataURL: src, index: e.data.index});
        });
    })
    .catch(err => {
        console.error(err);
    });      
});



