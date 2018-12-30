import React from 'react'
import styled from 'styled-components'

export default (props) => {
  return (
    <MyRow>
      {props.children}
    </MyRow>
  )
}

const MyRow = styled.div`
  margin-left: auto;
  margin-right: auto;
  width: calc(100% - 1.25rem);
  float: left;
  padding-left: 0.625rem;
  padding-right: 0.625rem;
/* 
  &::before,
  &::after {
    content: ' ';
    display: table;
  }
  &::after {
    clear: both;
  } */
`
