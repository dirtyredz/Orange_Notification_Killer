// This file is required by the index.html file and will
// be executed in the renderer process for that window.
// All of the Node.js APIs are available in this process.

const { ipcRenderer, remote, shell } = require('electron');
const { dialog } = remote;
const setApplicationMenu = require('./menu');

const form = document.querySelector('form');

const inputs = {
    python: form.querySelector('input[name="python"]'),
    mccmdcenter: form.querySelector('input[name="mccmdcenter"]'),
};

const buttons = {
  python: document.getElementById('chooseSource'),
  mccmdcenter: document.getElementById('chooseDestination'),
  submit: form.querySelector('button[type="submit"]'),
};

ipcRenderer.on('did-finish-load', () => {
    setApplicationMenu();
});

ipcRenderer.on('processing-did-succeed', (event, html) => {
    shell.openExternal(`file://${html}`);
});

ipcRenderer.on('processing-did-fail', (event, error) => {
    console.error(error);
    alert('Failed :\'(');
});

buttons.python.addEventListener('click', () => {
    const directory = dialog.showOpenDialog({
        properties: ['openDirectory'],
    });
    console.log(directory)
    if (directory) {
        inputs.python.value = directory;
    }
});

buttons.mccmdcenter.addEventListener('click', () => {
  const file = dialog.showOpenDialog({
    filters: [
      { name: 'ts4script', extensions: ['ts4script'] },
      { name: 'All Files', extensions: ['*'] }
    ],
    properties: [
      'openFile',
    ]
  })
  console.log(file)
  if (file) {
    inputs.mccmdcenter.value = file;
  }
});

form.addEventListener('submit', (event) => {
    event.preventDefault();
    console.log(inputs)
    ipcRenderer.send('did-submit-form', {
        python: inputs.python.value,
        mccmdcenter: inputs.mccmdcenter.value,
    });
});
