import React,{useEffect} from 'react';
function App() {
  useEffect(() => {
let h=prompt("Enter height in cm:");
let w=prompt("Enter weight in kg:");
let height=parseFloat(h)/100;
let weight=parseFloat(w);
let bmi=(weight/(height*height)).toFixed(2);
alert("Your BMI is: "+bmi);
  }, []);
  return (
    <div className="App">
    </div>
  );
}

export default App;

   
  
