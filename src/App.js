import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Components/main/Landing/Home';
import About from './Components/main/Landing/About';
import Detailedpage from './Components/main/Landing/Detailedpage';
import updateAllDocuments from './updateAllDocuments'

import Layout from './Layout/Layout';
import Contact from './Components/main/Landing/Contact';

function App() {
  // useEffect(() => {
  //   updateAllDocuments();
  // }, []);
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/detailedpage/:topic" element={<Detailedpage />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
