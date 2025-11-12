import { Routes, Route } from "react-router-dom";
import Header from "./component/Header";
import Footer from "./component/Footer";
import Food from "./component/Food";
import Name from "./component/Name";
import Counter from "./component/Counter";
import Counter2 from "./component/Counter2";
import Table from "./component/Table";
import Error from "./component/Error";
import Language from "./component/Language";
import Java from "./component/Java";
import Python from "./component/Python";
import UseContext from "./component/UseContext";
import Color from "./component/Color";
import UseReducer from "./useReducerInfo";
import UseMemoInfo from "./useMemoInfo";
import UseCallbackInfo from "./component/UseCallbackInfo";
import UseCallBackPractice from "./component/UseCallBackPractice";
import UseRefInfo from "./component/UseRefInfo";
import Home from "./Home";

const App = () => {
  return (
    <>
      <Header />
      <div className="container mt-3">
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/name" element={<Name name="Daud"/>} />
          <Route path="/food" element={<Food />} />
          <Route path="/counter" element={<Counter />} />
          <Route path="/counter2" element={<Counter2 />} />
          <Route path="/table" element={<Table />} />
          <Route path="/lang" element={<Language/>}>
              <Route path="java" element={<Java/>}/>
              <Route path="python" element={<Python/>}/>
          </Route>
          <Route path="/usecontext" element={<UseContext/>}/>
          <Route path="/colors" element={<Color/>}/>
          <Route path="/usereducer" element={<UseReducer/>}/>
          <Route path="/usememo" element={<UseMemoInfo/>}/>
          <Route path="/usecallback" element={<UseCallbackInfo/>}/>
          <Route path="/useref" element={<UseRefInfo/>}/>
          <Route path="/usecallbackpractice" element={<UseCallBackPractice/>}/>
          <Route path="*" element={<Error/>} />
        </Routes>
      </div>
      <Footer />
    </>
  );
};

export default App;
