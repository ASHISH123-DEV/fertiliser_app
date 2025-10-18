// import ProductList from "./Pages/ProductList"
// import Sidebar from "./Components/Sidebar"
// import Topbar from "./Components/Topbar"
// import { BrowserRouter as Router, Switch, Route } from "react-router-dom"

// import Home from "./Pages/Home"

// import "./App.css"

// function App() {
//   return (
//     <div className="App">
//       <Router>
//         <Topbar />
//         <div className="container">
//           <Sidebar />
//           <Switch>
//             <Route exact path="/">
//               <Home />
//             </Route>
//             <Route exact path="/product">
//               <ProductList />
//             </Route>
//           </Switch>
//         </div>
//       </Router>
//     </div>
//   )
// }

// export default App


import React from "react";
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import Topbar from "./Components/Topbar";
import Sidebar from "./Components/Sidebar";
import Home from "./Pages/Home/Home";
import ProductList from "./Pages/ProductList";
import Analytics from "./Pages/Analytics/Analytics";

import "./App.css";


function App() {
  return (
    <Router>
      <Topbar /> {/* Topbar always on top */}
      <div className="container">
        <Sidebar /> {/* Sidebar always on left */}
        <Switch>

          {/* home1 page  */}
<Route exact path="/">
            <div className="content">
             
             <Home/>
            </div>
          </Route>
          
          {/* Dashboard pages */}
          <Route exact path="/analytics">
            <div className="content">
             <Analytics/>
            </div>
          </Route>

          <Route exact path="/product">
            <div className="content">
              <ProductList />
            </div>
          </Route>

          
        </Switch>
      </div>
    </Router>
  );
}

export default App;
