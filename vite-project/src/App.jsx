import { useState } from 'react'
import './App.css'
import Header from "./components/Header";
import Product from "./components/Product";
import Footer from "./components/Footer";
import Card from "./components/Card";
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>

        <Header />
        <Product name="موبايل" price="5000" />
        <Product name="لاب توب" price="15000" />
        <Product name="تابلت" price="8000" />

        <Card title="موبايل ماركة سامسونج " content="هذا وصف  الموبايل السامسونج اس 20 ." />
        <Card title="لاب توب ماركة ديل " content="هذا وصف  اللاب ديل جيل عاشر." />
        <Card title="تابلت ماركة لينوفو" content="هذا وصف التابلت اللينوفو ." />

      </div>
    
      <div className="card">

        <h2>العدد هو {count} </h2>
        <button onClick={() => setCount((count) => count + 1)}>
          إضافة رقم  
        </button>
        <button onClick={() => setCount((count) => count - 1)}>
          طرح رقم 
        </button>
        <button onClick={() => setCount(() => 0)}>
         إعادة تعيين الرقم 
        </button>

        <Footer />

      </div>
   
    </>
  )
}

export default App
