import React from 'react'
import styled from 'styled-components'

export default (props) => {
  const {
    large,
    children,
    ...rest
  } = props
  return (
    <ButtonContainer large={large}>
      <button
        type="button"
        {...rest}
      >
        {children}
      </button>
    </ButtonContainer>
  )
}

const ButtonContainer = styled.span`
  margin: 0;
  white-space: nowrap;
  display: table-cell;
  vertical-align: middle;
  text-align: center;
  height: 100%;
  width: 1%;
  padding: 0 20px;

  & button {
    border-radius: 25px;
    background-color: #d8d8d8;
    color: rgb(47, 88, 171);
    box-shadow: grey 2px 2px 5px;
    background: linear-gradient(rgb(255, 255, 255) 0%, rgb(236, 236, 236) 100%);
    margin: 0;
    display: ${props => props.large ? "block" : "inline-block"};
    text-align: center;
    line-height: 1;
    cursor: pointer;
    -webkit-appearance: none;
    transition: background-color .25s ease-out, color .25s ease-out, transform 200ms cubic-bezier(0.000, 1.650, 0.175, 1.650);
    vertical-align: middle;
    border: 1px solid transparent;
    padding: .85em 1em;
    margin: 0 0 1rem;
    font-size: ${props => props.large ? "1.25rem" : ".9rem"};
    width: ${props => props.large ? "calc(100% - 2em)" : "auto"};

    &:hover {
      color: #28ba22;
      transform: ${props => props.large ? "scale(1.02)" : "scale(1.10)"};
    }
    &:disabled:hover,
    &:disabled {
      color: grey;
      transform: none;
      cursor: not-allowed;
    }
  }
`
