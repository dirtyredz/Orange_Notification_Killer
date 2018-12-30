import { Menu, shell } from 'electron'

export default class MenuBuilder {
  constructor(mainWindow) {
    this.mainWindow = mainWindow;
    this.menuTemplate = this.buildDefaultTemplate()
  }

  buildMenu() {
    if (
      process.env.NODE_ENV === 'development' ||
      process.env.DEBUG_PROD === 'true'
    ) {
      this.menuTemplate = [
        ...this.menuTemplate,
        ...this.buildDevelopmentTemplate()
      ]
    }

    const menu = Menu.buildFromTemplate(this.menuTemplate);
    Menu.setApplicationMenu(menu);

    return menu;
  }

  buildDevelopmentTemplate() {
    const template = [
      {
        label: 'Debug',
        submenu: [
          {
            label: 'Reload',
            accelerator: 'CmdOrCtrl+R',
            click(item, focusedWindow) {
              if (focusedWindow) {
                focusedWindow.reload();
              }
            },
          },
          {
            label: 'Toggle Developer Tools',
            accelerator: process.platform === 'darwin' ? 'Alt+Command+I' : 'f12',
            click(item, focusedWindow) {
              if (focusedWindow) {
                focusedWindow.webContents.toggleDevTools();
              }
            },
          },
        ],
      }
    ]

    return template
  }

  buildDefaultTemplate() {
    const templateDefault = [
      {
        label: '&File',
        submenu: [
          {
            label: '&Close',
            accelerator: 'Ctrl+W',
            click: () => {
              this.mainWindow.close();
            }
          }
        ]
      },
      {
        label: '&View',
        submenu:
          [
            {
              label: 'Toggle &Full Screen',
              accelerator: 'F11',
              click: () => {
                this.mainWindow.setFullScreen(
                  !this.mainWindow.isFullScreen()
                );
              }
            }
          ]
      },
      {
        label: 'Help',
        submenu: [
          {
            label: 'MC Command Center',
            click() {
              shell.openExternal('https://deaderpool-mccc.com/#/releases');
            }
          },
          {
            label: 'Python',
            click() {
              shell.openExternal('https://www.python.org/downloads/release/python-370/')
            }
          },
          {
            label: 'Github',
            click() {
              shell.openExternal('https://github.com/dirtyredz/Orange_Notification_Killer');
            }
          },
          {
            label: 'Issues',
            click() {
              shell.openExternal('https://github.com/dirtyredz/Orange_Notification_Killer/issues');
            }
          }
        ]
      }
    ];

    return templateDefault;
  }
}
