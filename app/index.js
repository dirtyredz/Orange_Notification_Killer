import React from 'react';
import { render } from 'react-dom';
import './global.css';
import Main from './components/Main'
// import '../node_modules/normalize.css/normalize.css'
import 'normalize.css'

render(
  <Main />,
  document.getElementById('root')
);
