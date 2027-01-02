import {Routes, Route} from "react-router-dom";
import WorkFlow_Board from "./Components/Pages/WorkFlow_board.tsx";

const App = () => {
  return (
    <>
        <Routes>
              <Route path="/" element={<WorkFlow_Board/>} />
        </Routes>
    </>
  )
}

export default App;