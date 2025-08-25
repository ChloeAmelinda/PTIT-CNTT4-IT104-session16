import React, { Component } from 'react'
import LoginStatus from './components/LoginStatus'
import SubjectList from './components/SubjectList'
import Exercise3 from './components/Exercise3'
import ClickCounter from './components/ClickCounter'
import UseForm from './components/UseForm'
import ThemeSwitcher from './components/ThemeSwitcher'
import ShopUI from './components/Exercise9/Shop'
export default class App extends Component {
  render() {
    return (
      <div>
        <SubjectList></SubjectList>
        <LoginStatus></LoginStatus>
        <Exercise3></Exercise3>
        <ClickCounter></ClickCounter>
        <UseForm></UseForm>
        <ThemeSwitcher></ThemeSwitcher>
        <ShopUI></ShopUI>
      </div>
    )
  }
}
