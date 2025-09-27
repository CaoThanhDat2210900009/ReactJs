import React, { Component } from 'react';
import ctdEventComp from './components/ctdEventComp';
import ctdEventCompClass from './components/ctdEventCompClass';
import ctdEventForm1 from './components/ctdEventForm1';
import ctdEventForm2 from './components/ctdEventForm2';

class ctdApp extends Component {
  render() {
    return (
       <div className='container border'>
          <h1 className='text-center'> Cao Thành Đạt <br/>ReactJs - Form - Event</h1>
          <hr/>

          <ctdEventComp />

          <ctdEventCompClass />

          <ctdEventForm1 />

          <ctdEventForm2 />
      </div>
    );
  }
}

export default ctdApp;