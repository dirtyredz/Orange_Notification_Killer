import { app, BrowserWindow, ipcMain } from 'electron'
import fs from 'fs'
import settings from 'electron-settings'
import zip from './utils/zip'
import {default as pythonHandler} from './utils/python'
import log from 'electron-log';
import { autoUpdater } from "electron-updater"
import MenuBuilder from './menu';
import path from 'path'
import MyPackage from '../package.json'

export default class AppUpdater {
  constructor() {
    log.transports.file.level = 'info';
    autoUpdater.logger = log;
    autoUpdater.checkForUpdatesAndNotify();
  }
}

const appName = MyPackage.build.productName;
app.setName(appName);
const tempDir = path.join(app.getPath('temp'), app.getName())
const appData = app.getPath('appData');
app.setPath('userData', path.join(appData, appName));

// Keep a global reference of the window object, if you don't, the window will
// be closed automatically when the JavaScript object is garbage collected.
let mainWindow;
function createWindow() {
  mainWindow = new BrowserWindow({ width: 800, height: 800 });
  mainWindow.loadURL(`file://${__dirname}/index.html`);
  mainWindow.on('closed', () => {
    // Dereference the window object, usually you would store windows
    // in an array if your app supports multi windows, this is the time
    // when you should delete the corresponding element.
    mainWindow = null;
  });
  mainWindow.webContents.on('did-finish-load', () => {
    mainWindow.webContents.send(
      'did-finish-load',
      {python: settings.get('main.python_directory'),
      mccmdcenter: settings.get('main.mc_cmd_center_location')}
    );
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

    // Validate Python Path
    sendMessage('Checking for valid Python path.')
    if (!Python.validPythonPath()) {
      sendMessage('Not a valid Python.')
      mainWindow.webContents.send('complete');
      return;
    }

    // Validate ts4Script
    sendMessage('Checking for ts4script package.')
    if (!Zip.is_zip(mccmdcenter)) {
      sendMessage('Not valid ts4script file.')
      mainWindow.webContents.send('complete');
      return;
    }

    // Save locations
    settings.set('main', {
      python_directory: python,
      mc_cmd_center_location: mccmdcenter
    });

    // Unpack ts4script
    Zip.Unpack(mccmdcenter, tempDir, () => {
      sendMessage(`Unpacking: ${mccmdcenter}`)

      // Decompile
      sendMessage(`Decompiling Mc Command Center scripts`)
      Python.decompile(tempDir, (err, results) => {
        if (err) { mainWindow.webContents.send('complete'); throw err; }
        sendMessage('Decompile Complete')

        // do stuff to file
        Python.replaceLines(path.join(tempDir, 'decompiled', 'mc_injections.py'),
          /ErrorNotificationPost.show_mc_error_happened_notification/g,
          'x=1#ErrorNotificationPost.show_mc_error_happened_notification'
          ,(err) => {
            if (err) { mainWindow.webContents.send('complete'); throw err}

            // Compile Files
            sendMessage('Compiling.. edited files')
            Python.compile('mc_injections.py', (err, results) => {
              if (err) { mainWindow.webContents.send('complete'); throw err }
              sendMessage('Compilation complete.')

              // // Remove unused files
              // fs.unlinkSync(path.join(tempDir, 'mc_injections.pyc'))
              // fs.copyFileSync(
              //   path.join(
              //     tempDir,
              //     'decompiled',
              //     '__pycache__',
              //     'mc_injections.cpython-37.pyc'
              //   ),
              //   path.join(tempDir, 'mc_injections.pyc')
              // )
              // Python.clearCompiled(() => {
              //   sendMessage(`Deleting old: ${mccmdcenter}`)
              //   fs.unlinkSync(mccmdcenter)

              //   // Package
              //   sendMessage('Packaging MC Command Center.')
              //   Zip.Pack(tempDir, mccmdcenter, (err, data) => {
              //     sendMessage(data.totalBytes + ' total bytes');
              //     sendMessage('Packaging Complete!');

              //     // Complete
              //     mainWindow.webContents.send('complete');
              //   })
              // })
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

  const menuBuilder = new MenuBuilder(mainWindow);
  menuBuilder.buildMenu();

  new AppUpdater();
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
