import React, { Component } from 'react'
import styled from 'styled-components'

export default class Button extends Component {
  render() {
    return (
      <ButtonContainer large={this.props.large}>
        <button
          type="button"
          {...this.props}
        >
          {this.props.children}
        </button>
      </ButtonContainer>
    )
  }
}

const ButtonContainer = styled.span`
  margin: 0;
  white-space: nowrap;
  display: table-cell;
  vertical-align: middle;
  padding-top: 0;
  padding-bottom: 0;
  text-align: center;
  height: 100%;
  width: 1%;

  & button {
    margin: 0;
    display: ${props => props.large ? "block" : "inline-block"};
    text-align: center;
    line-height: 1;
    cursor: pointer;
    -webkit-appearance: none;
    transition: background-color .25s ease-out,color .25s ease-out;
    vertical-align: middle;
    border: 1px solid transparent;
    border-radius: 0;
    padding: .85em 1em;
    margin: 0 0 1rem;
    font-size: ${props => props.large ? "1.25rem" : ".9rem"};
    background-color: #076b6b;
    color: #fefefe;
    width: ${props => props.large ? "100%" : "auto"};

    &:hover {
      background-color: #1583cc;
      color: #fefefe;
    }
  }
`
