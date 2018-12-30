import React from 'react'
import styled from 'styled-components'

export default (props) => {
  return (
    <MyLabel>
      {props.children}
    </MyLabel>
  )
}

const MyLabel = styled.label`
  display: block;
  margin: 0;
  font-size: 0.875rem;
  font-weight: normal;
  line-height: 1.8;
  color: #000;
`
