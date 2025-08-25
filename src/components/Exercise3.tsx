import React, { Component } from 'react'

export default class Exercise3 extends Component {
  render() {
    

    return (
      <div style={{ backgroundColor: "black", display: "flex", flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: "10px", padding: "20px" }}>
        <h2 style={{ color: "white", width: "100%" }}>Bai 3:</h2>

        <label style={{  backgroundColor: "blue" }}>Primary</label>
        <label style={{  backgroundColor: "gray" }}>Secondary</label>
        <label style={{  backgroundColor: "green" }}>Success</label>
        <label style={{  backgroundColor: "yellow", color: "black" }}>Warning</label>
        <label style={{  backgroundColor: "red" }}>Danger</label>
        <label style={{  backgroundColor: "deepskyblue", color: "black" }}>Info</label>
        <label style={{  backgroundColor: "white", color: "black", border: "1px solid #ccc" }}>Light</label>
        <label style={{  backgroundColor: "black", border: "1px solid white" }}>Dark</label>
        <a href="#" style={{  background: "none", color: "deepskyblue", textDecoration: "underline" }}>Link</a>
      </div>
    )
  }
}
