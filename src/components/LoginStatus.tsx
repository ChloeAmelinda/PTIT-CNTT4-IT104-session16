import React, { Component } from 'react';

type State = {
  LoginStatus: boolean;
};

export default class LoginStatus extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      LoginStatus: false
    };
  }

  toggleLogin = () => {
    const newStatus = this.state.LoginStatus ? false : true;
    this.setState({ LoginStatus: newStatus });
  };

  render() {
    const { LoginStatus } = this.state;
    return (
      <div>
        <h2>Bài 2</h2>
        <h2>{LoginStatus ? 'Xin chào, User!' : 'Vui lòng đăng nhập để tiếp tục.'}</h2>
        <button onClick={this.toggleLogin}>
          {LoginStatus ? 'Đăng xuất' : 'Đăng nhập'}
        </button>
      </div>
    );
  }
}
