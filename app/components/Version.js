import React from 'react'
import MyPackage from '../../package.json'
import styled from 'styled-components'

export default () => {
  return (
    <BottomRight>v{MyPackage.version}</BottomRight>
  )
}

const BottomRight = styled.span`
  position: absolute;
  bottom: 0;
  right: 0;
  padding: 30px;
  color: #a5a5a5;
`;
