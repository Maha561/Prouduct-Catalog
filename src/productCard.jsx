

function Product(props) {

  

  return (
    <div className="card">
      <img src={props.image} alt="" />
      <h1>Name: {props.name}</h1>
      <h3>Price: ₹{props.price}</h3>
      <h3>Category: {props.type}</h3>
      <h4>Rating: {props.rating}</h4>
      <button>buy now</button>

      
    </div>
  );
}

export default Product;