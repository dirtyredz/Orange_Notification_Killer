import React, { Component } from 'react'
import { remote } from 'electron'
import styled from 'styled-components'
import Input from './Input'
import Button from './Button'
import Label from './Label'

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
    console.log(directory)
    if (directory) {
      this.Input.current.value = directory;
      this.props.updateDirectory(directory[0])
    }
  }
  render() {
    return (
      <Label>
        Python Path
        <SameLine>
          <Input
            name="python"
            placeholder="/path/to/your/python/directory"
            value={this.props.value}
            ref={this.Input}
          />
          <Button
            disabled={this.props.disabled}
            onClick={this.handleClick}
          >
            Choose Directory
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
