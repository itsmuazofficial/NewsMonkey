import React, {useState} from "react";
import Navbar from "./components/Navbar";
import News from "./components/News";
import NewsItem from "./components/NewsItem";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import LoadingBar from "react-top-loading-bar";
const App = () =>  {
  const [progress, setProgress] = useState(0);
    return (
      <div>
        <BrowserRouter>
          <Navbar />
          <LoadingBar
            color="#f11946"
            height={3}
            progress={progress}
          />
          <Routes>
            <Route
              path="/"
              element={
                <News setProgress={setProgress}
                  key="general"
                  pageSize={9}
                  country="us"
                  category="general"
                />
              }
            />
            <Route
              path="/business"
              element={
                <News setProgress={setProgress}
                  key="business"
                  pageSize={9}
                  country="us"
                  category="business"
                />
              }
            />
            <Route
              path="/entertainment"
              element={
                <News setProgress={setProgress}
                  key="entertainment"
                  pageSize={9}
                  country="us"
                  category="entertainment"
                />
              }
            />
            <Route
              path="/sport"
              element={
                <News setProgress={setProgress} key="sport" pageSize={9} country="us" category="sport" />
              }
            />
            <Route
              path="/technology"
              element={
                <News setProgress={setProgress}
                  key="technology"
                  pageSize={9}
                  country="us"
                  category="technology"
                />
              }
            />
            <Route
              path="/science"
              element={
                <News setProgress={setProgress}
                  key="science"
                  pageSize={9}
                  country="us"
                  category="science"
                />
              }
            />
            <Route
              path="/health"
              element={
                <News setProgress={setProgress}
                  key="health"
                  pageSize={9}
                  country="us"
                  category="health"
                />
              }
            />
            <Route
              path="/general"
              element={
                <News setProgress={setProgress}
                  key="general"
                  pageSize={9}
                  country="us"
                  category="general"
                />
              }
            />
          </Routes>
        </BrowserRouter>
      </div>
    );
  
}
export default App;