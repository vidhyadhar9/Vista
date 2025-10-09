import React from 'react';
import ReactDOM from 'react-dom/client';
import Header from './components/Header';
import Body from './components/Body';
import Footer from './components/Footer';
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

const reactDom = ReactDOM.createRoot(document.getElementById('root'));
reactDom.render(<Applayout/>);