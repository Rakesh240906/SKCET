import { Component } from "react";

class Child extends Component{
    constructor(props){
        super(props)
        // this.state = {show : false}
    }
    componentDidMount(){
        console.log("Child component mounted");
    }

    componentWillUnmount(){
        console.log("Child component unmounted");
    }

    render(){
        return(
            <div>
                <h1>Child Component</h1>
            </div>
        )
    }
}

export default Child;