import React, {useContext} from 'react'
import { userContext, facultyContext } from '../App';

function ThirdLevelComp(props) {
    const user= useContext(userContext);
    const faculty= useContext(facultyContext);

    return (
      <>
        {props.children}
        <p>Iam <b>{user}</b>. Student at <b>{faculty}</b></p>
      </>
    )
}

export default ThirdLevelComp
