import "./App.css";
import Single from "./Component/Single";
import Hasib from "./Component/User";
import Users from "./Component/Users";

function App() {
  const person = {
    name: "Hasib Ahmed Shrabon ",
    age: "21",
    learn: "js and react",
  };
  const anotherperson = {
    names: "kona",
    type: "femal",
  };
  return (
    <>
      <h1>
        Hello duniya, I am {person.name} and I am {person.age} years old, I am
        learning {person.learn} very strongly
      </h1>
      <button>click me</button>
      <div>
        <Users user={person} kona={anotherperson}></Users>
      </div>
      <Hasib kona={anotherperson}></Hasib>
      <Single></Single>
    </>
  );
}

export default App;
