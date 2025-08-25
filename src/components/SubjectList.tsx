import React, { Component } from 'react'
type state = {
  subject:string[]
}
export default class SubjectList extends Component<{}, state> {
    constructor(props:{}){
      super(props)
      this.state ={
        subject:["Math" , "VietNamese" , "English" , "Chemestry" , "Biology"]
      }
    }
  render() {
    
    return (
      <div>
        <h2>Bai 1:</h2>
        <ul>{this.state.subject.map((s , index) =>(
        <li key={index}>{s}</li>)
        )}</ul>
      </div>
    )
  }
}
