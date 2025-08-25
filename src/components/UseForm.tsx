import React, { Component, type ChangeEvent } from 'react'

type state = {
  name: string,
  email: string,
  age: number | string,
  error: string,
  success: string
}

export default class UseForm extends Component<{}, state> {
  constructor(props: {}) {
    super(props)
    this.state = {
      name: '',
      email: '',
      age: '',
      error: '',
      success: ''
    }
  }

  handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const name = this.state.name.trim()
    const email = this.state.email.trim().toLocaleLowerCase()
    const ageStr = this.state.age.toString().trim()
    const ageNum = Number(ageStr)

    // check rong
    if (!name || !email || !ageStr) {
      this.setState({ error: "not empty", success: '' })
      return
    }

    // email hop le
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    if (!emailOk) {
      this.setState({ error: "ko hop le", success: '' })
      return
    }

    // tuoi phai la so duong
    if (Number.isNaN(ageNum)) {
      this.setState({ error: "tuoi phai la so", success: '' })
      return
    }
    if (ageNum <= 0) {
      this.setState({ error: "tuoi ko dc am", success: '' })
      return
    }

    this.setState({
      success: `fullname : ${name}, email:${email} , age:${ageNum}`,
      error: ''
    })
  }

  handleChangeName = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({ name: e.target.value, success: '' })
  }
  handleChangeEmail = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({ email: e.target.value, success: '' })
  }
  handleChangeAge = (e: ChangeEvent<HTMLInputElement>) => {
    this.setState({ age: e.target.value, success: '' })
  }
  handleReset = () => {
    this.setState({ name: '', email: '', age: '', error: '', success: '' })
  }

  render() {
    return (
      <div>
        <h2>Bai 5:</h2>
        <form  onSubmit={this.handleSubmit}>
          <h2>Information user</h2>

          <input
            type="text"
            placeholder='FUll name'
            name="name"
            value={this.state.name}
            onChange={this.handleChangeName}
          /><br />

          <input
            type="text"
            placeholder='Email'
            name="email"
            value={this.state.email}
            onChange={this.handleChangeEmail}
          /><br />

          <input
            type="text"
            placeholder='Age'
            name="age"
            value={this.state.age}
            onChange={this.handleChangeAge}
          /><br />

          <button type="submit">Submit</button>
          <button type="button" onClick={this.handleReset}>delete all</button>
        </form>

        {this.state.error && <p style={{ color: 'red' }}>{this.state.error}</p>}
        {this.state.success && <p style={{ color: 'green' }}>{this.state.success}</p>}
      </div>
    )
  }
}
