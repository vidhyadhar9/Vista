import React from 'react';
import {createBrowserRouter, RouterProvider} from 'react-router-dom';
import ReactDOM from 'react-dom/client';
import Header from './components/Header';
import Body from './components/Body';
import Footer from './components/Footer';
import About from './components/About';
import Contact from './components/Contact';
import '../index.css';



const Applayout = () => {
  return (
    <div>
      <Header />
      <Body />
      <Footer />
    </div>
  )
}


const appRouter = createBrowserRouter(
  [
    {
      path: '/',
      element: <Applayout />,
      errorElement: <h1>OOPS! Page Not Found</h1>,
    },
    {
      path: '/about',
      element: <About />,
    },
    {
      path: '/contact',
      element: <Contact />,
    },
  ],
  {
    future: {
      v7_startTransition: true,
      v7_relativeSplatPath: true,  // include all future flags to silence all warnings
    },
  }
);


const reactDom = ReactDOM.createRoot(document.getElementById('root'));
reactDom.render(<RouterProvider router={appRouter} />);
// reactDom.render(<Applayout/>);