import React, { Component } from 'react'
import { remote } from 'electron'
import styled from 'styled-components'
import Input from './Input'
import Button from './Button'
import Label from './Label'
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
      <Label>
        MC_Cmd_Center.t4script
        <SameLine className="input-group">
          <Input
            name="mccmdcenter"
            placeholder="/path/to/your/mc_cmd_center.t4script"
            value={this.props.value}
            ref={this.Input}
          />
          <Button
            disabled={this.props.disabled}
            onClick={this.handleClick}
          >
            Choose File
          </Button>
        </SameLine>
      </Label>
    )
  }
}

const SameLine = styled.span`
  display: table;
  width: 100%;
  margin-bottom: 1rem;
`
