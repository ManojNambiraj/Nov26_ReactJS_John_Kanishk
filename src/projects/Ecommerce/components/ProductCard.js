import React from "react";

function ProductCard(props) {
  return (
    <section class="card" style={{ width: "18rem" }}>
      <img src={props.product.img} class="card-img-top" alt="..." />
      <div class="card-body">
        <h4 class="card-title">{props.product.pName}</h4>
        <h5 class="card-title">Rs. {props.product.price}</h5>
        <p class="card-text">{props.product.pDesc}</p>
        <button class="btn-solid theme-primary">
          Add to cart
        </button>
      </div>
    </section>
  );
}

export default ProductCard;
