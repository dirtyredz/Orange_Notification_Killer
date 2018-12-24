const { app, BrowserWindow, ipcMain } = require('electron');
import {default as pythonHandler} from './utils/python'
import zip from './utils/zip'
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
    mainWindow.loadURL(`file://${__dirname}/app/index.html`);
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
    const Zip = new zip()
    
    sendMessage('Checking for valid Python path.')
    if (!Python.validPythonPath()) {
      sendMessage('Not a valid Python.')
      mainWindow.webContents.send('complete');
      return;
    }

    sendMessage('Checking for ts4script package.')
    if (!Zip.is_zip(mccmdcenter)) {
      sendMessage('Not valid ts4script file.')
      mainWindow.webContents.send('complete');
      return;
    }

    settings.set('main', {
      python_directory: python,
      mc_cmd_center_location: mccmdcenter
    });

    Zip.Unpack(mccmdcenter, tempDir, () => {
      sendMessage(`Unpacking: ${mccmdcenter}`)

      sendMessage(`Decompiling Mc Command Center scripts`)
      // Decompile
      Python.decompile(tempDir, (err, results) => {
        if (err) { throw err; }
        sendMessage('Decompile Complete')

        // do stuff to file
        Python.replaceLines(`${tempDir}/decompiled/mc_injections.py`,
          /ErrorNotificationPost.show_mc_error_happened_notification/g,
          'x=1#ErrorNotificationPost.show_mc_error_happened_notification'
          ,(err) => {
            if (err) { throw err}
            sendMessage('Compiling.. edited files')

            // Compile Files
            Python.compile('mc_injections.py', (err, results) => {
              if (err) { throw err }

              // Swap Files
              sendMessage('Compilation complete.')

              // Remove unused files
              fs.unlinkSync(`${tempDir}/mc_injections.pyc`)
              fs.copyFileSync(`${tempDir}/decompiled/__pycache__/mc_injections.cpython-37.pyc`,`${tempDir}/mc_injections.pyc`)
              Python.clearCompiled(() => {
                sendMessage(`Deleting old: ${mccmdcenter}`)
                fs.unlinkSync(mccmdcenter)
                // Package
                sendMessage('Packaging MC Command Center.')

                Zip.Pack(tempDir, mccmdcenter, (err, data) => {
                  sendMessage(data.totalBytes + ' total bytes');
                  sendMessage('Packaging Complete!');
                  mainWindow.webContents.send('complete');
                })
              })
            })
          })
      })
    })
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
