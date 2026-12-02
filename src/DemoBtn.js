import React from "react";

function DemoBtn(props) {
  return (
    <div>
      <button
        onClick={() => {
          props.handlebtn(props.btnName);
        }}
        style={{ backgroundColor: props.btnColor, color: "white" }}
      >
        {props.btnName}
      </button>
    </div>
  );
}

export default DemoBtn;

// import './App.css';
// import DemoBtn from './DemoBtn';

// function App() {

//   const handlebtn = (value) => {
//     alert(value);
//   }

//   return (
//     <div className="App">
//       <h1>Hello world..!</h1>

//       <DemoBtn btnName="Music" btnColor="blue" handlebtn={handlebtn} />
//       <DemoBtn btnName="Drama" btnColor="red" handlebtn={handlebtn} />
//       <DemoBtn btnName="Sportz" btnColor="yellow" handlebtn={handlebtn} />
//       <DemoBtn btnName="College" btnColor="violet" handlebtn={handlebtn} />
//       <DemoBtn btnName="Movies" btnColor="green" handlebtn={handlebtn} />
//       <DemoBtn btnName="Books" btnColor="pink" handlebtn={handlebtn} />
//     </div>
//   );
// }

// export default App;
