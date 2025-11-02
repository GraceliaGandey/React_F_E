// komponen adalah fungsi yang me return jsx
// div adalah pemisah dan juga konteiner(bisa di stailyng)
// frakmen yang hanya berfungsi sebagai kontainer = <>
import HelloWorld from "./HelloWorld";

const App = () => {  //bagian pertama js
  let hello = "Hello World"
  return (
    // bagian 2 JSX
  <> 
    <div className="text-[25px] bg-yellow-500 m-10 p-10 font-serif">
      {hello}
    </div>
    <HelloWorld/>
  <HelloWorld text="ini adalah Hello World 1"/>
  <HelloWorld text="ini adalah Hello World 2"/>
  </>
  );
};



export default App;