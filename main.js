const { app, BrowserWindow, ipcMain } = require('electron');
import {default as pythonHandler} from './python'
let {PythonShell} = require('python-shell')
const os = require('os')
const fs = require('fs')
const unzip = require('unzip')
var archiver = require('archiver');
const decompress = require('decompress');
 
// Keep a global reference of the window object, if you don't, the window will
// be closed automatically when the JavaScript object is garbage collected.
let mainWindow;
const tempDir = `${os.tmpdir()}/mcc_orangeboxremover`

function createWindow() {
    mainWindow = new BrowserWindow({ width: 800, height: 800, titleBarStyle: 'hidden' });
    mainWindow.loadURL(`file://${__dirname}/index.html`);
    mainWindow.on('closed', () => {
        // Dereference the window object, usually you would store windows
        // in an array if your app supports multi windows, this is the time
        // when you should delete the corresponding element.
        mainWindow = null;
    });
    mainWindow.webContents.on('did-finish-load', () => {
        mainWindow.webContents.send('did-finish-load');
    });
}

function handleSubmission() {
    ipcMain.on('did-submit-form', (event, argument) => {
      const { python, mccmdcenter } = argument;
      fs.createReadStream(mccmdcenter)
      .pipe(unzip.Extract({ path: tempDir }))
      .on('close',()=>{

      // decompress(mccmdcenter, tempDir).then(files => {
        console.log('Unzip has finished')
        console.log('Deleting original mc command center')
        fs.unlinkSync(mccmdcenter)

        const Python = new pythonHandler(python)
        Python.decompile(`${tempDir}/mc_file_io.pyc`, () => {
          console.log('packaging mc command center.')
          // create a file to stream archive data to.
          var output = fs.createWriteStream(mccmdcenter);
          var archive = archiver('zip', {
            zlib: { level: 9 } // Sets the compression level.
          });

          // listen for all archive data to be written
          // 'close' event is fired only when a file descriptor is involved
          output.on('close', function() {
            console.log(archive.pointer() + ' total bytes');
            console.log('archiver has been finalized and the output file descriptor has closed.');
            fs.unlinkSync(tempDir)
          });

          // good practice to catch warnings (ie stat failures and other non-blocking errors)
          archive.on('warning', function(err) {
            if (err.code === 'ENOENT') {
              // log warning
            } else {
              // throw error
              throw err;
            }
          });

          // good practice to catch this error explicitly
          archive.on('error', function(err) {
            throw err;
          });

          // pipe archive data to the file
          archive.pipe(output);

          // append files from a sub-directory, putting its contents at the root of archive
          archive.directory(tempDir, false);

          // finalize the archive (ie we are done appending files but streams have to finish yet)
          // 'close', 'end' or 'finish' may be fired right after calling this method so register to them beforehand
          archive.finalize();
        })

        
      });
    });
}

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.on('ready', () => {
    createWindow();
    handleSubmission();
});

app.on('window-all-closed', () => {
    // On OS X it is common for applications and their menu bar
    // to stay active until the user quits explicitly with Cmd + Q
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

app.on('activate', () => {
    // On OS X it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (mainWindow === null) {
        createWindow();
    }
});
