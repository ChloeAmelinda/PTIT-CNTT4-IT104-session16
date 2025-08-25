import React, { Component } from 'react'

type Theme = "light" | "dark";
type state = {
  theme: Theme,
  isDarkMode: boolean
}

export default class ThemeSwitcher extends Component<{}, state> {
  constructor(props: {}) {
    super(props)
    this.state = {
      theme: "light",
      isDarkMode: false
    }
  }

  // Toggle theme + đồng bộ isDarkMode
  setTheme = () => {
    this.setState(prev => ({
      theme: prev.theme === "light" ? "dark" : "light",
      isDarkMode: !prev.isDarkMode
    }))
  }

  render() {
    const style: React.CSSProperties = {
      backgroundColor: this.state.theme === "light" ? "#fff" : "#000",
      color: this.state.theme === "light" ? "#000" : "#fff",
      minHeight: "200px",
      padding: "16px",
      transition: "all .2s ease"
    }

    return (
      <div style={style}>
        <h2>Bài 6: Theme Switcher</h2>
        <p>Current theme: <b>{this.state.theme}</b></p>
        <button onClick={this.setTheme}>
          Change Theme
        </button>
      </div>
    )
  }
}
