import jsQR from "jsqr";
import { PNG } from "pngjs";
import fs from "fs";

fs.createReadStream("qr_img.png")
  .pipe(
    new PNG({
      filterType: 4,
    })
  )
  .on("parsed", function () {
    console.log(this);
    const rawImageData= this.data;

    const code = jsQR(rawImageData, this.width, this.height);

    if (code) {
    console.log("Found QR code=>", code.data);
    }
  });

