import './App.css'
import { RouterProvider } from "react-router-dom";
import { router } from "./router/index.jsx";
import { useDispatch } from 'react-redux';
import { profileUser } from './redux/authSlice.js';
import { useEffect, useState } from 'react';
function App() {
const dispatch = useDispatch();
  
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    const restoreSession = async () => {
      try {
        await dispatch(profileUser()); 
      } catch (error) {
        console.log("No active session found");
      } finally {
        setIsInitializing(false);
      }
    };

    restoreSession();
  }, [dispatch]);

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
