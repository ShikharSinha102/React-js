import React from 'react'

function Shikhar() {

    const password = document.getElementById('pass');

    if(password==="shikharsinha"){
        console.log("hello shikhar you are logined");
    }
    else{
        console.log("Enter the corrrect password");
    }
    return (

        <div><input type="password"  id='pass'/></div>

        
    )
}

export default Shikhar
