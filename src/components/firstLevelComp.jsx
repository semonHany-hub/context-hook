import React, { Component } from 'react'
import SecondLevelComp from './secondLevelComp'

class FirstLevelComp extends Component {
  render() {
    return (
      <div>
        <SecondLevelComp></SecondLevelComp>
      </div>
    )
  }
}

export default FirstLevelComp
