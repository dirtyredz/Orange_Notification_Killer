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
  box-sizing: border-box;
  width: 100%;
  height: 2.4375rem;
  padding: .5rem;
  border: 1px solid #cacaca;
  font-family: inherit;
  font-size: 1rem;
  color: #2f58ab;
  background-color: rgba(255,255,255,0.6);
  box-shadow: inset 0 1px 2px rgba(10,10,10,.1);
  border-radius: 0;
  transition: box-shadow .5s,border-color .25s ease-in-out;
  line-height: normal;
`
