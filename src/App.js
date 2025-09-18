import './App.css';
import Chats from './chats/chats';
import Login from './login';
import { BrowserRouter, Route, Switch } from 'react-router-dom/cjs/react-router-dom.min.js';


function App() {
  return (
    <div className="App">
      <BrowserRouter> 
        <Switch>
          <Route path="/" exact component={Login} />
          <Route path="/login" exact component={Login} />
          <Route path="/chat" exact component={Chats} />
       </Switch>
      </BrowserRouter>
    </div>
  );
}

export default App;
