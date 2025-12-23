import { BrowserRouter, Routes, Route } from "react-router"
import SignIn from "./components/SignIn"
import SignUp from "./components/SignUp"
import UserImages from "./components/UserImages"

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SignUp/>}/>
        <Route path="/signin" element={<SignIn/>}/>
        <Route path="/images" element={<UserImages/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
