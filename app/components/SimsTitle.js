import React, { Component } from 'react'
import styled from 'styled-components'
import GreyPlumbob from '../GreyPlumbob.png'

export default class SimsTitle extends Component {
  render() {
    return (
      <Title>
        <Plumpop>
          <img src={GreyPlumbob} width={30} height={45}/>
        </Plumpop>&nbsp;<span>{this.props.children}</span>
      </Title>
    )
  }
}

const Title = styled.div`
  font-family: "Lilita One", sans-serif;
  font-weight: 400;
  margin: 0;
  display: inline-block;
  padding: 5px 30px 10px 10px;
  border-bottom-right-radius: 23px;
  color: #4671b1;
  background: linear-gradient(to bottom, #ececec 0%,#ffffff 100%);
  box-shadow: 2px 2px 5px grey;
`

const Plumpop = styled.div`
  border-radius: 50%;
  border: solid #92acb8 3px;
  width: 50px;
  height: 50px;
  display: inline-block;
  background-color: #b2ceda;
  margin-bottom: -30px;
  position: relative;
  margin-right: 25px;
  box-shadow: inset 0 0 9px #ffffff;

  & > img {
    position: absolute;
    padding: 2.5px 10px;
  }
`
