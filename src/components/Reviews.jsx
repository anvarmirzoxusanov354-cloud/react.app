import React from 'react';
import userAvatar from '../ICONS/Ellipse 2.svg';

const Reviews = () => {
  return (
    <div className="container">
      <section className="inform-cards">
        <h1>We have millions of best wishers</h1>
        <div className="inform-boxess">
          {[1, 2, 3].map((item) => (
            <div className="inform-box" key={item}>
              <div className="inform-card">
                <div className="class"></div>
                <p>Eleifend fames amet, fames enim. Ullamcorper pellentesque ac volutpat nibh aliquet et.</p>
              </div>
              <div className="inform-img">
                <img src={userAvatar} alt="user" />
                <h6><b>Cameron Williamson</b>, <span>CEO</span></h6>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Reviews;