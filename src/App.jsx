import { BrowserRouter, Routes, Route } from "react-router";
import MyNavbar from "./components/MyNavbar";
import MainSearch from "./components/MainSearch";
import CompanySearchResults from "./components/CompanySearchResults";
import Favourites from "./components/Favourites";


function App() {
  return (
    <BrowserRouter>
    <MyNavbar />
    <Routes>
      <Route path="/" element={<MainSearch />} />
      <Route path="/company/:company" element={<CompanySearchResults />} />
      <Route path="/favourites" element={<Favourites />} />
    </Routes>
    </BrowserRouter>
  )
}

export default App
