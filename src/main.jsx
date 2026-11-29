import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter} from 'react-router-dom'
import { Provider } from "react-redux";
// import appStore from "../src/utils/AppStore.jsx"
import appStore from "./utils/AppStore.jsx";  
import App from './App.jsx';
// Pill that tells the user when the sleeping backend is waking up
import ServerWakeUp from './components/ServerWakeUp.jsx';
import './index.css'


createRoot(document.getElementById('root')).render(
  <Provider store={appStore}>
  <StrictMode>
    <BrowserRouter>
    <App />
    {/* Mounted once so it runs on app load on every route */}
    <ServerWakeUp />
    </BrowserRouter>
  </StrictMode>
  </Provider>,
)
