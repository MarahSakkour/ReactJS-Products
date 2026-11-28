import './App.css';
import Product from './components/product';

function App() {
  return (
    <div className='app'>
      <Product image={"🏡"} name={"House"} description={"New Modern House"} price={10000}/>
      <Product image={"📱"} name={"Phone"} description={"Smart phone"} price={499}/>
      <Product image={"💻"} name={"Laptop"} description={"Fast laptop"} price={899}/>
      <Product image={"🎧"} name={"Headphones"} description={"Wireless headphones"} price={79}/>
      <Product image={"🚗"} name={"Car"} description={"New Comfort Car"} price={7000}/>
      <Product image={"👚"} name={"T-shirt"} description={"Stylish T-shirt"} price={30}/>
      <Product image={"👖"} name={"Pants"} description={"Comfort Pants"} price={90}/>
      
    </div>
  );
}

export default App;
