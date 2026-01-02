// COMPONENTS IMPORT
import { BigBoard } from "./components/BigBoard";

// INTERNAL IMPORTS
import { AnimationStyles } from "./Styles";

function App() {
  return (
    <div className="App" style={{width: '100wh', height: '100vh'}}>
      <AnimationStyles/>
      <BigBoard/>
    </div>
  );
}

export default App;
