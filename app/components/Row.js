import React, { Component } from 'react'
import styled from 'styled-components'

export default class Row extends Component {
  render() {
    return (
      <MyRow>
        {this.props.children}
      </MyRow>
    )
  }
}

const MyRow = styled.div`
  margin-left: auto;
  margin-right: auto;
  width: 100%;
  float: left;
  padding-left: 0.625rem;
  padding-right: 0.625rem;

  &::before,
  &::after {
    content: ' ';
    display: table;
  }
  &::after {
    clear: both;
  }
`
