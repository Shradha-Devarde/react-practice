import Button from "./Button";
import Home from "./Home";
import Contact from "./contact";
import About from "./about";
import Greeting from "./Greeting";
function App() {
  let name = "Shradha";
  let age = 21;
  return (
    <>
    <h1>Hello</h1>
    <h1>Welcome to React - {name} and your age is {age}</h1>
    <Greeting fname = {name} age = '12'/>
    <Button/>
    <Home />
    <Contact />
    <About />
    </>
  )
}
export default App;