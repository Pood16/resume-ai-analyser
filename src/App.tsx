
import { Routes, Route } from 'react-router'
import Home from "./pages/Home.tsx";
import Upload from "./pages/Upload.tsx";
import LayoutPage from "./components/LayoutPage.tsx";

function App() {


  return (
    <Routes>
        <Route path="/" element={<LayoutPage />}>
            <Route index element={<Home />} />
            <Route path="uplaod" element={<Upload />} />
        </Route>
    </Routes>
  )
}

export default App
