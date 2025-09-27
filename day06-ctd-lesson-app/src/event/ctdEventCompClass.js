import React, { Component } from 'react';

class ctdEventCompClass extends Component {

    ctd_Func1 = ()=>{
        alert("Hàm không có tham số")
    }

    ctd_Func2 = (param)=>{
        alert("Hàm có tham số:\n"+ param)
    }

    render() {
        return (
            <div>
                <h2>Event in class component</h2>
                <button onClick={this.ctd_Func1}>Click</button>
                <button onClick={()=>this.ctd_Func2("Cao Thành Đạt")}>Click Param</button>
            </div>
        );
    }
}

export default ctdEventCompClass;