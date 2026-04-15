import React from 'react';
import feat1 from '../IMAGES/features_image1.png';
import feat2 from '../IMAGES/features_image2.png';
import feat3 from '../IMAGES/features_image3.png';

const Features = () => {
  return (
    <>
      <div className="container">
        <section className="feature1">
          <div className="left-content">
            <p>Always online</p>
            <h3>Real-time support with cloud</h3>
            <a href="/">Learn more</a>
          </div>
          <img src={feat1} alt="feature1" />
        </section>
      </div>
      <div className="container">
        <section className="feature2">
          <img src={feat2} alt="feature2" />
          <div className="left-content">
            <p>FREE COME COST</p>
            <h3>Save cost for you and family</h3>
            <a href="/">Learn more</a>
          </div>
        </section>
      </div>
      <div className="container">
        <section className="feature3">
          <div className="left-content">
            <p>Use anytime</p>
            <h3>Use anytime when you need</h3>
            <a href="/">Learn more</a>
          </div>
          <img src={feat3} alt="feature3" />
        </section>
      </div>
    </>
  );
};

export default Features;