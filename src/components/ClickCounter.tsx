import React, { Component } from 'react'
type state = {
    count:number
}
export default class ClickCounter extends Component <{}, state> {
    constructor(props:{}){
        super(props)
        this.state = {
            count:0
        }
    }
    handleClick = ()=>{
        this.setState( times => ({count:times.count+1}))
    }
  render() {
    return (
      <div>
        <h2>Bai 4:</h2>
        <h2>Click count : {this.state.count}</h2>
        <button onClick={this.handleClick}>Click me</button>
      </div>
    )
  }
}
