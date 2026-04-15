import React from 'react';

const Pricing = () => {
  return (
    <div className="container">
      <section className="plan-box">
        <h1>Choose your flexible plan.</h1>
        <div className="card-box">
          
          {/* Starter Plan */}
          <div className="innercard-box">
            <img src="" alt="" />
            <h5>Starter plan</h5>
            <ul>
              <li>Store unlimited data</li>
              <li>Export to pdf, xls, csv</li>
              <li>Cloud server support</li>
            </ul>
            <p>$9.99/<span>year</span></p>
            <span className="paaa">up to 3 user + 1.99 per user</span><br />
            <button className="btn">Get this</button>
          </div>

          {/* Silver Plan */}
          <div className="innercard-box">
            <img src="" alt="" />
            <h5>Silver plan</h5>
            <ul>
              <li>Store unlimited data</li>
              <li>Export to pdf, xls, csv</li>
              <li>Cloud server support</li>
            </ul>
            <p>$19.99/<span>year</span></p>
            <span className="paaa">up to 3 user + 1.99 per user</span><br />
            <button className="btn1">Get this</button>
          </div>

          {/* Diamond Plan */}
          <div className="innercard-box">
            <img src="" alt="" />
            <h5>Diamond plan</h5>
            <ul>
              <li>Store unlimited data</li>
              <li>Export to pdf, xls, csv</li>
              <li>Cloud server support</li>
            </ul>
            <p>$29.99/<span>year</span></p>
            <span className="paaa">up to 3 user + 1.99 per user</span><br />
            <button className="btn">Get this</button>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Pricing;