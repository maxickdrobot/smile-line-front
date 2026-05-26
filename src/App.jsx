import { RouterProvider } from 'react-router-dom'
import './App.scss'
import AuthLayout from './layouts/AuthLayout/AuthLayout.jsx'
import { router } from './router/index.jsx'
import { Provider, useDispatch } from 'react-redux'
import { store } from './redux/store.js'
import { me } from './redux/auth/authThunks.js'
import { useEffect } from 'react'

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(me());
  }, [dispatch]);

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
