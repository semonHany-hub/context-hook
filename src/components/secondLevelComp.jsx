import React, { Component } from 'react'
import {userContext, facultyContext} from '../App'
import ThirdLevelComp from './thirdLevelComp'

class SecondLevelComp extends Component {
  render() {
    return (
      <div>
        <userContext.Consumer>
            {
                (user)=>{
                    return(
                        <facultyContext.Consumer>
                            {
                                (faculty)=>{
                                    return (
                                        <>
                                            <h2>with contextConsumer component</h2>
                                            <p>Iam <b>{user}</b>. Student at <b>{faculty}</b></p>
                                            <br/>
                                            <ThirdLevelComp>
                                                <h2>with useContext hook</h2>
                                            </ThirdLevelComp>
                                        </>
                                    )
                                }
                            }
                        </facultyContext.Consumer>
                    )
                }
            }
        </userContext.Consumer>
      </div>
    )
  }
}

export default SecondLevelComp
