import unzip from 'unzip2'
import archiver from 'archiver'
import is_zip from 'is-zip-file'
import fs from 'fs'
import path from 'path'

export default class Zip {
  constructor() {

  }

  Pack(source, dest, callback) {
    var output = fs.createWriteStream(dest);
    var archive = archiver('zip', {
      zlib: { level: 9 } // Sets the compression level.
    });

    // listen for all archive data to be written
    // 'close' event is fired only when a file descriptor is involved
    output.on('close', () => {
      this.cleanTemp(source, () => {
        callback(null, { totalBytes: archive.pointer() })
      })
    });

    // good practice to catch warnings (ie stat failures and other non-blocking errors)
    archive.on('warning', (err) => {
      if (err.code === 'ENOENT') {
        // log warning
      } else {
        // throw error
        throw err;
      }
    });

    // good practice to catch this error explicitly
    archive.on('error', (err) => {
      throw err;
    });

    // pipe archive data to the file
    archive.pipe(output);

    // append files from a sub-directory, putting its contents at the root of archive
    archive.directory(source, false);

    // finalize the archive (ie we are done appending files but streams have to finish yet)
    // 'close', 'end' or 'finish' may be fired right after calling this method so register to them beforehand
    archive.finalize();
  }

  is_zip(source) {
    return is_zip.isZipSync(source)
  }

  cleanTemp(source, callback) {
    if (!fs.existsSync(source)) {
      fs.mkdirSync(source);
      callback()
      return
    }
    fs.readdir(source, (err, files) => {
      if (err) throw err;
      // keep track of how many we have to go.
      let remaining = files.length;
      if ( remaining == 0 ) {
        callback()
        return
      }
      for (const file of files) {
        fs.unlinkSync(path.join(source, file), err => {
          if (err) throw err;
        });
        remaining -= 1;
        if ( remaining == 0 ) {
          callback()
          return
        }
      }
    });
  }

  Unpack(source, dest, callback){
    this.cleanTemp(dest, () => {
      fs.createReadStream(source)
      .pipe(unzip.Extract({ path: dest }))
      .on('close',()=>{
        callback()
      });
    })
  }
}
