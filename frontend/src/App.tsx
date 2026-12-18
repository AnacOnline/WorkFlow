import {Routes, Route} from "react-router-dom";
import WorkFlow from "./Components/Pages/WorkFlow";

const App = () => {
  return (
    <>
        <Routes>
              <Route path="/" element={<WorkFlow/>} />
        </Routes>
    </>
  )
}

export default App;