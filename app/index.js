import React from 'react';
import { render } from 'react-dom';
import './global.css';
import Main from './components/Main'
import MyPackage from '../package.json'

render(
  <Main version={MyPackage.version}/>,
  document.getElementById('root')
);
