import React, { Component } from 'react'
import styled from 'styled-components'

export default class Input extends Component {
  render() {
    return (
      <MyInput
        type="text"
        {...this.props}
      />
    )
  }
}

const MyInput = styled.input`
  margin: 0;
  white-space: nowrap;
  display: table-cell;
  vertical-align: middle;
  border-radius: 0;
  height: 2.5rem;
`
