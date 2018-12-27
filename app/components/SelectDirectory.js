import React, { Component } from 'react'
import { remote } from 'electron'

const { dialog } = remote;

export default class SelectDirectory extends Component {
  constructor() {
    super()

    this.handleClick = this.handleClick.bind(this)

    this.Input = React.createRef();
  }
  handleClick() {
    const directory = dialog.showOpenDialog({
      defaultPath: this.props.value,
      properties: ['openDirectory'],
    });
    if (directory) {
      this.Input.current.value = directory;
      this.props.updateDirectory(directory[0])
    }
  }
  render() {
    return (
      <label>
        Python Path
        <span className="input-group">
          <input
            className="input-group-field"
            type="text" name="python"
            placeholder="/path/to/your/python/directory"
            value={this.props.value}
            ref={this.Input}
          />
          <span className="input-group-button">
            <button
              className="button"
              type="button"
              id="chooseSource"
              onClick={this.handleClick}
            >
              Choose Directory
            </button>
          </span>
        </span>
      </label>
    )
  }
}
