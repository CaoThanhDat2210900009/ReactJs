import React, { Component } from 'react';
import ctdFuncComp from './components/ctdFuncComp';
import ctdClassComp from './components/ctdClassComp';
import ctdrRenderList from './components/ctdrRenderList';
import ctdListStudent from './components/ctdListStudent';

class ctdApp extends Component {
  constructor(props){
    super(props);
    this.state = {
            students: [
                { id: 1, name: "Nguyễn Văn A", age: 20, gender: "Nam", isActive: true },
                { id: 2, name: "Trần Thị B", age: 21, gender: "Nữ", isActive: true },
                { id: 3, name: "Lê Văn C", age: 22, gender: "Nam", isActive: false },
                { id: 4, name: "Phạm Thị D", age: 19, gender: "Nữ", isActive: true },
                { id: 5, name: "Hoàng Văn E", age: 23, gender: "Nam", isActive: false }
            ],
        }
  }
  render() {
    return (
      <div className='container border'>
        <h1>Cao Thành Đạt</h1>
        <h2>Ôn tập: conponent / props / state / Render ListKey</h2>
        <hr/>
        <ctdFuncComp />
        <hr/>
        <ctdFuncComp fullName="Thành Đạt" address="FitNTU" email="caothanhdatthanhdat@gmail.com"></ctdFuncComp>

        <ctdClassComp />
        <ctdClassComp name="thành Đạt" age="36" phone = "0905433997" email="caothanhdatthanhdat@gmail.com"></ctdClassComp>

        <hr/>
        <ctdrRenderList />
        <hr/>
        <ctdListStudent students = {this.state.students} />
      </div>
    );
  }
}

export default ctdApp;