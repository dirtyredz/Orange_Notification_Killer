import React, { Component } from 'react'
import { ipcRenderer, remote } from 'electron'
import SelectDirectory from './SelectDirectory'
import SelectFile from './SelectFile'
import setApplicationMenu from '../menu'

export default class Main extends Component {
  constructor() {
    super()

    this.state = {
      Processing: false,
      PythonDirectory: "",
      TS4ScriptFile: ""
    }

    this.handleSubmit = this.handleSubmit.bind(this)

    this.Messages = React.createRef();
  }
  componentDidMount() {
    ipcRenderer.on('did-finish-load', (sender, settings) => {
      setApplicationMenu();
      this.setState({
        PythonDirectory: settings.python,
        TS4ScriptFile: settings.mccmdcenter
      })
    });

    ipcRenderer.on('message', (sender,message) => {
      var node = document.createElement("LI");
      var textnode = document.createTextNode(message);
      node.appendChild(textnode);
      const MessagesUL = this.Messages.current
      MessagesUL.appendChild(node);
      console.log(message)
    });

    ipcRenderer.on('complete', (event, error) => {
      this.setState({ Processing: false })
    });

    ipcRenderer.on('processing-did-fail', (event, error) => {
      console.error(error);
      alert('Failed :\'(');
    });
  }

  handleSubmit(event) {
    event.preventDefault();
    this.setState({ Processing: true })
    const MessagesUL = this.Messages.current
    while (MessagesUL.firstChild) {
      MessagesUL.removeChild(MessagesUL.firstChild);
    }
    ipcRenderer.send('did-submit-form', {
      python: this.state.PythonDirectory,
      mccmdcenter: this.state.TS4ScriptFile,
    });
  }

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <span>{this.props.version}</span>
        <div className="row">
          <div className="medium-12 columns">
            <h1>
              Orange Notification Killer
            </h1>
            <h5 style={{color: "#808080"}}>
              Made with love, for my wife Lorelei.
            </h5>
          </div>
        </div>
        <br />
        <div className="row">
          <div className="medium-12 columns">
            <SelectDirectory
              updateDirectory={(dir)=>{this.setState({PythonDirectory: dir})}}
              value={this.state.PythonDirectory}
              disabled={this.state.Processing}
            />
            <SelectFile
              updateFile={(file)=>{this.setState({TS4ScriptFile: file})}}
              value={this.state.TS4ScriptFile}
              disabled={this.state.Processing}
            />
          </div>
        </div>
        <div className="row">
          <div className="medium-12 columns">
            <button
              className="large expanded button"
              type="submit"
              disabled={this.state.Processing}
            >
              Apply
            </button>
          </div>
        </div>
        <div className="row">
          <div className="medium-12 columns">
            <ul
              ref={this.Messages}
              id="messages"
            >
            </ul>
          </div>
        </div>
      </form>
    )
  }
}
