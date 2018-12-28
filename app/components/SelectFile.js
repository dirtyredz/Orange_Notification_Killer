import React, { Component } from 'react'
import { remote } from 'electron'
import Input from './Input'
import Button from './Button'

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
          <Input
            name="mccmdcenter"
            placeholder="/path/to/your/mc_cmd_center.t4script"
            value={this.props.value}
            ref={this.Input}
          />
          <Button onClick={this.handleClick}>
            Choose File
          </Button>
        </span>
      </label>
    )
  }
}
