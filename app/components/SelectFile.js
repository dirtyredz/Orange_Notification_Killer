import React, { Component } from 'react'
import { remote } from 'electron'

const { dialog } = remote;

export default class SelectFile extends Component {
  constructor() {
    super()

    this.handleClick= this.handleClick.bind(this)

    this.Input = React.createRef();
  }
  handleClick() {
    const file = dialog.showOpenDialog({
      defaultPath: this.props.value,
      filters: [
        { name: 'ts4script', extensions: ['ts4script'] },
        { name: 'All Files', extensions: ['*'] }
      ],
      properties: [
        'openFile',
      ]
    })
    if (file) {
      this.Input.current.value = file
      this.props.updateFile(file[0])
    }
  }
  render() {
    return (
      <label>
        MC_Cmd_Center.t4script
        <span className="input-group">
          <input
            className="input-group-field"
            type="text"
            name="mccmdcenter"
            placeholder="/path/to/your/mc_cmd_center.t4script"
            value={this.props.value}
            ref={this.Input}
          />
          <span className="input-group-button">
            <button
              className="button"
              type="button"
              id="chooseDestination"
              onClick={this.handleClick}
            >
              Choose File
            </button>
          </span>
        </span>
      </label>
    )
  }
}
