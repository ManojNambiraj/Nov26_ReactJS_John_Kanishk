import React from "react";
import ProductCard from "./components/ProductCard";
import img1 from "../../assets/images/SARGO.avif"
import img2 from "../../assets/images/brown.jxl"
import img3 from "../../assets/images/LEWEL.jxl"
import img4 from "../../assets/images/white.jxl"

function Ecommerce() {

    const data = [
      {
        id: 1,
        pName: "Alagh T-shirt",
        pDesc:
          "ALAGH BROTHERS Men Cotton Blend Relaxed Fit Printed T-Shirt",
        img: img1,
        price: 2000,
      },
      {
        id: 2,
        pName: "AUSK Men",
        pDesc: "AUSK Men Cotton Blend Oversized Fit Printed T-Shirt",
        img: img2,
        price: 3500,
      },
      {
        id: 3,
        pName: "LEWEL",
        pDesc: "LEWEL Cotton Blend Oversized Fit Printed 3/4th Sleeves Men's",
        img: img3,
        price: 1800,
      },
      {
        id: 4,
        pName: "SARGO",
        pDesc: "SARGO 7 Men Lycra Regular Fit Colorblock Polo T Shirt",
        img: img4,
        price: 5600,
      },
      {
        id: 5,
        pName: "Causal",
        pDesc: "Lycra Regular Fit Colorblock Polo T Shirt",
        img: img2,
        price: 7600,
      },
    ];

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-10">
          <div className="row">
            {
                data.map((product) => {
                    return <ProductCard product={product} />;
                })
            }
          </div>
        </div>
        <div className="col-2">right</div>
      </div>
    </div>
  );
}

export default Ecommerce;
