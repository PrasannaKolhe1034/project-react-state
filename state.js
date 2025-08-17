import React from 'react';
import ReactDOM from 'react-dom';
class Student extends React.Component(){
    constructor(props){
        super(props)
        this.state={
            Egg:"Proteins",
            Rice:"Carbohydrates",
            Cheese:"Fats",
            Fruits_and_Vegetables:"Vitamins and Minerals"
               
        };
    }
render(){
    return(
         <div>
         <h1>Nutrients Facts</h1>
         <p>Egg contains (this.props.Egg)</p>   
         <p>Rice contains (this.props.Rice)</p>
         <p>Cheese contains (this.props.Cheese)</p>
         <p>Fruits and Vegetables contain (this.props.Fruits_and_Vegetables)</p>
         </div>
    );
    
}
}
ReactDOM.render(<Student />,document.getElementById('root'));