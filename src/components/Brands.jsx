import React from 'react';
import productImg from '../IMAGES/product_img.png';
import brand1 from '../ICONS/brand1.png';
import brand2 from '../ICONS/brand2.png';
import brand3 from '../ICONS/brand3.png';
import brand4 from '../ICONS/brand4.png';
import brand5 from '../ICONS/brand5.png';

const Brands = () => {
  return (
    <section className="product">
      <div className="box">
        <div className="container">
          <img src={productImg} alt="product-img" />
        </div>
      </div>
      <div className="container">
        <div className="brands">
          <img src={brand1} alt="brand" />
          <img src={brand2} alt="brand" />
          <img src={brand3} alt="brand" />
          <img src={brand4} alt="brand" />
          <img src={brand5} alt="brand" />
        </div>
      </div>
    </section>
  );
};

export default Brands;