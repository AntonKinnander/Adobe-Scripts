// photoshop rotation animation script by Akinnander44 
// http://antonkinnander.se

// rotates layer and saves PNG sequence

#target photoshop

// check if document open
if (app.documents.length === 0) {
  alert("Please open a document first.");
} else {
  var doc = app.activeDocument;
  var layer = doc.activeLayer;

  // check if layer selected
  if (layer.isBackgroundLayer) {
    alert("Please select a non-background layer.");
  } else {
    // prompt for number of frames
    var frameCount = parseInt(
      prompt("Enter number of frames for 360° rotation:", "36")
    );

    if (frameCount && frameCount > 0) {
      // calculate rotation per frame
      var rotationPerFrame = 360 / frameCount;

      // prompt for output folder
      var outputFolder = Folder.selectDialog(
        "Select folder to save PNG frames"
      );

      if (outputFolder) {
        // store original ruler units
        var originalRulerUnits = app.preferences.rulerUnits;
        app.preferences.rulerUnits = Units.PIXELS;

        // get layer bounds
        var bounds = layer.bounds;
        var centerX = (bounds[0].value + bounds[2].value) / 2;
        var centerY = (bounds[1].value + bounds[3].value) / 2;

        // Save PNG options
        var pngOptions = new PNGSaveOptions();
        pngOptions.compression = 9;
        pngOptions.interlaced = false;

        for (var i = 0; i < frameCount; i++) {
          // Rotate
          if (i > 0) {
            layer.rotate(
              rotationPerFrame,
              AnchorPosition.MIDDLECENTER
            );
          }

          // Save frame
          var frameNumber = zeroPad(i, frameCount.toString().length);
          var fileName = "frame_" + frameNumber + ".png";
          var saveFile = new File(outputFolder + "/" + fileName);

          // save temporary
          var tempDoc = doc.duplicate();
          tempDoc.flatten();
          tempDoc.saveAs(saveFile, pngOptions, true);
          tempDoc.close(SaveOptions.DONOTSAVECHANGES);
        }

        // reset rotation
        layer.rotate(-360, AnchorPosition.MIDDLECENTER);

        // restore ruler units incase
        app.preferences.rulerUnits = originalRulerUnits;

        alert(
          "Animation frames saved successfully!\n" +
            frameCount +
            " frames exported to:\n" +
            outputFolder.fsName
        );
      }
    } else {
      alert("Invalid frame count. Please enter a positive number.");
    }
  }
}

// helper function for degrees 
function zeroPad(num, totalLength) {
  var numStr = num.toString();
  while (numStr.length < totalLength) {
    numStr = "0" + numStr;
  }
  return numStr;
}