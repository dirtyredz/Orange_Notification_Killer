const { app, BrowserWindow, ipcMain } = require('electron');
import {default as pythonHandler} from './python'
let {PythonShell} = require('python-shell')
const os = require('os')
const fs = require('fs')
const unzip = require('unzip2')
var archiver = require('archiver');
var rimraf = require('rimraf');
const settings = require('electron-settings');
var ZIP_FILE = require('is-zip-file');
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
      settings.get('main.python_directory');
      settings.has('main.mc_cmd_center_location');

      mainWindow.webContents.send('did-finish-load',{python: settings.get('main.python_directory'), mccmdcenter: settings.get('main.mc_cmd_center_location')});
    });
}

function sendMessage(message) {
  mainWindow.webContents.send('message', message);
}

function handleSubmission() {
    ipcMain.on('did-submit-form', (event, argument) => {
      const { python, mccmdcenter } = argument;

      const Python = new pythonHandler(python)

      if (!Python.validPythonPath()) {
        sendMessage('Not a valid Python.')
        mainWindow.webContents.send('complete');
        return;
      }

      if (!ZIP_FILE.isZipSync(mccmdcenter)) {
        sendMessage('Not valid ts4script file.')
        mainWindow.webContents.send('complete');
        return;
      }

      settings.set('main', {
        python_directory: python,
        mc_cmd_center_location: mccmdcenter
      });

      fs.createReadStream(mccmdcenter)
      .pipe(unzip.Extract({ path: tempDir }))
      .on('close',()=>{
        // decompress(mccmdcenter, tempDir).then(files => {
        sendMessage(`Unpacking: ${mccmdcenter}`)

        sendMessage(`Decompiling Mc Command Center scripts`)
        Python.decompile(tempDir, (err, results) => {
          if (err) { throw err }
          // DECOMPILED
          sendMessage('Decompile Complete')
          // do stuff to file

          if (!fs.existsSync(`${tempDir}/decompiled/mc_injections.py`) || !fs.existsSync(`${tempDir}/mc_injections.pyc`)) {
            sendMessage('Missing MC_Cmd_Center files needed, did you select the correct MC_Cmd_Center file?')
            mainWindow.webContents.send('complete');
            return;
          }

          fs.readFile(`${tempDir}/decompiled/mc_injections.py`, 'utf8', (err,data) => {
            if (err) { throw err }
            var result = data.replace(/ErrorNotificationPost.show_mc_error_happened_notification/g, 'x=1#ErrorNotificationPost.show_mc_error_happened_notification');
            sendMessage('Removing orange box')
            fs.writeFile(`${tempDir}/decompiled/mc_injections.py`, result, 'utf8', (err) => {
              if (err) return sendMessage(err);
              // COMPILE
              Python.compile(`${tempDir}/decompiled/mc_injections.py`, (err, results) => {
                if (err) { throw err }
                sendMessage('Compiling edited files')
                // Swap Files

                if (!fs.existsSync(`${tempDir}/decompiled/__pycache__/mc_injections.cpython-37.pyc`)) {
                  sendMessage('Failed to compile files.')
                  mainWindow.webContents.send('complete');
                  return;
                }

                fs.unlinkSync(`${tempDir}/mc_injections.pyc`)
                fs.copyFileSync(`${tempDir}/decompiled/__pycache__/mc_injections.cpython-37.pyc`,`${tempDir}/mc_injections.pyc`)
                rimraf(`${tempDir}/decompiled`, () => {
                  sendMessage(`Deleting: ${mccmdcenter}`)
                  fs.unlinkSync(mccmdcenter)
                  // Package
                  sendMessage('Packaging MC Command Center.')
                  // create a file to stream archive data to.
                  var output = fs.createWriteStream(mccmdcenter);
                  var archive = archiver('zip', {
                    zlib: { level: 9 } // Sets the compression level.
                  });

                  // listen for all archive data to be written
                  // 'close' event is fired only when a file descriptor is involved
                  output.on('close', function() {
                    sendMessage(archive.pointer() + ' total bytes');
                    sendMessage('Packaging Complete!');
                    mainWindow.webContents.send('complete');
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
                });
              })
            });
          });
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
