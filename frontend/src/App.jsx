import './App.css'
import { RouterProvider } from "react-router-dom";
import { router } from "./router/index.jsx";
import { useDispatch, useSelector } from 'react-redux';
import { profileUser } from './redux/userAction.js';
import { useEffect, useState } from 'react';
function App() {
const dispatch = useDispatch();
  
  const [isInitializing, setIsInitializing] = useState(true);
const isAuthenticated = useSelector((state) => state.auth.isLoggedIn) ;
    
  useEffect(() => {
    const restoreSession = async () => {
      try {
        dispatch(profileUser()); 
        console.log(isAuthenticated);
      } catch (error) {
        console.log("No active session found");
      } finally {
        setIsInitializing(false);
      }
    };

    restoreSession();
  }, [dispatch,isAuthenticated]);

  if (isInitializing) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-[#f6fbfc]">
        <h1 className="text-2xl font-bold text-[#0a65cc]">Loading...</h1>
      </div>
    );
  }
  return (
      <>
          <>
              <RouterProvider router={router} />
          </>
      </>
  );
}

export default App
