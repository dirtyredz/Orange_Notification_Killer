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

ipcRenderer.on('did-finish-load', (sender, settings) => {
    setApplicationMenu();
    inputs.python.value = settings.python
    inputs.mccmdcenter.value = settings.mccmdcenter
});

ipcRenderer.on('message', (sender,message) => {
  var node = document.createElement("LI");                 // Create a <li> node
  var textnode = document.createTextNode(message);         // Create a text node
  node.appendChild(textnode);                              // Append the text to <li>
  document.getElementById("messages").appendChild(node);     // Append <li> to <ul> with id="myList"
  console.log(message)
});

// ipcRenderer.on('processing-did-succeed', (event, html) => {
//     shell.openExternal(`file://${html}`);
//     console.log(settings)
// });

ipcRenderer.on('complete', (event, error) => {
  buttons.submit.disabled = false
});

ipcRenderer.on('processing-did-fail', (event, error) => {
    console.error(error);
    alert('Failed :\'(');
});

buttons.python.addEventListener('click', () => {
    const directory = dialog.showOpenDialog({
      defaultPath: inputs.python.value,
      properties: ['openDirectory'],
    });
    if (directory) {
        inputs.python.value = directory;
    }
});

buttons.mccmdcenter.addEventListener('click', () => {
  const file = dialog.showOpenDialog({
    defaultPath: inputs.mccmdcenter.value,
    filters: [
      { name: 'ts4script', extensions: ['ts4script'] },
      { name: 'All Files', extensions: ['*'] }
    ],
    properties: [
      'openFile',
    ]
  })
  if (file) {
    inputs.mccmdcenter.value = file;
  }
});

form.addEventListener('submit', (event) => {
    event.preventDefault();
    buttons.submit.disabled = true
    var myNode = document.getElementById("messages")
    while (myNode.firstChild) {
      myNode.removeChild(myNode.firstChild);
    }
    ipcRenderer.send('did-submit-form', {
        python: inputs.python.value,
        mccmdcenter: inputs.mccmdcenter.value,
    });
});
