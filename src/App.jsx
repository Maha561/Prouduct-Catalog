import Product from "./productCard";

import laptop from "./assets/laptop.png";
import bag from "./assets/bag.png";
import headphones from "./assets/image.png";
import keyboard from "./assets/keyboard.png";
import shoes from "./assets/shoes.png";
import shirt from "./assets/T-shirt.png";
import watch from "./assets/watch.png";

function App() {
  return (
    <>
      <Product image={laptop} name="Laptop" price="55000" type="Electronics" rating="4.5" inStock={true} />
      <Product image={bag} name="Backpack" price="1200" type="Accessories" rating="4.1" inStock={false} />
      <Product image={headphones} name="Headphones" price="2500" type="Electronics" rating="4.2" inStock={true} />
      <Product image={keyboard} name="Keyboard" price="2000" type="Electronics" rating="4.3" inStock={true} />
      <Product image={shoes} name="Shoes" price="1800" type="Fashion" rating="4.0" inStock={false} />
      <Product image={shirt} name="T-Shirt" price="700" type="Fashion" rating="4.0" inStock={true} />
      <Product image={watch} name="Watch" price="3000" type="Accessories" rating="4.4" inStock={true} />
      <Product image={laptop} name="Laptop" price="65000" type="Electronics" rating="4.5" inStock={true} />
      <Product image={keyboard} name="Keyboard" price="3000" type="Electronics" rating="4.3" inStock={false} />
      <Product image={shirt} name="T-Shirt" price="800" type="Fashion" rating="4.0" inStock={true} />
    </>
  );
}

export default App;