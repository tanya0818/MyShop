import React from "react";

const BannerSection = () => {
  return (
    <div className="container my-4">
      <div className="row g-3">
        {/* Main Slider Banner */}
        <div className="col-md-8">
          <div
            id="mainBannerCarousel"
            className="carousel slide rounded overflow-hidden"
            data-bs-ride="carousel"
          >
            <div className="carousel-inner">
              {/* Slide 1 */}
              <div className="carousel-item active">
                <div
                  className="p-4 d-flex align-items-center justify-content-between"
                  style={{ backgroundColor: "#ffe5f1" }}
                >
                  <div>
                    <h6 className="mb-1">Big saving days sale</h6>
                    <h3 className="fw-bold">Apple iPhone 13 128 GB, Pink</h3>
                    <h4 className="text-danger mb-3">₹35,500.00</h4>
                    <a href="#" className="btn btn-danger">
                      SHOP NOW
                    </a>
                  </div>
                  <img
                    src="https://m.media-amazon.com/images/I/61bK6PMOC3L._SX679_.jpg"
                    alt="iPhone 13"
                    style={{ height: "200px" }}
                  />
                </div>
              </div>

              {/* Slide 2 */}
              <div className="carousel-item">
                <div
                  className="p-4 d-flex align-items-center justify-content-between"
                  style={{ backgroundColor: "#fff0db" }}
                >
                  <div>
                    <h6 className="mb-1">Exclusive Offer</h6>
                    <h3 className="fw-bold">Samsung Galaxy S22 Ultra</h3>
                    <h4 className="text-danger mb-3">₹89,999.00</h4>
                    <a href="#" className="btn btn-warning text-white">
                      SHOP NOW
                    </a>
                  </div>
                  <img
                    src="https://m.media-amazon.com/images/I/71J8tz0UeJL._SX679_.jpg"
                    alt="Samsung S22"
                    style={{ height: "200px" }}
                  />
                </div>
              </div>

              {/* Slide 3 */}
              <div className="carousel-item">
                <div
                  className="p-4 d-flex align-items-center justify-content-between"
                  style={{ backgroundColor: "#e8f0fe" }}
                >
                  <div>
                    <h6 className="mb-1">Hot Deal</h6>
                    <h3 className="fw-bold">OnePlus Nord CE 3 Lite</h3>
                    <h4 className="text-danger mb-3">₹18,999.00</h4>
                    <a href="#" className="btn btn-primary">
                      SHOP NOW
                    </a>
                  </div>
                  <img
                    src="https://m.media-amazon.com/images/I/61LB+d0vheL._SX679_.jpg"
                    alt="OnePlus"
                    style={{ height: "200px" }}
                  />
                </div>
              </div>
            </div>

            {/* Controls */}
            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#mainBannerCarousel"
              data-bs-slide="prev"
            >
              <span className="carousel-control-prev-icon"></span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#mainBannerCarousel"
              data-bs-slide="next"
            >
              <span className="carousel-control-next-icon"></span>
            </button>
          </div>
        </div>

        {/* Right Side Banners */}
        <div className="col-md-4 d-flex flex-column gap-3">
          <div
            className="p-3 rounded d-flex align-items-center justify-content-between"
            style={{ backgroundColor: "#e6f0f8" }}
          >
            <div>
              <h6 className="mb-1">Buy Men's Footwear with low price</h6>
              <h5 className="text-danger">₹1500</h5>
              <a href="#" className="text-decoration-underline">
                SHOP NOW
              </a>
            </div>
            <img
              src="https://serviceapi.spicezgold.com/download/1742445116899_file_1734774478545_1017934b-ebb7-4394-ab4e-8033671295541721124227083ASTEROIDMenColourblockedSuedeSneakers1.jpg"
              alt="Footwear"
              style={{ height: "70px" }}
            />
          </div>

          <div
            className="p-3 rounded d-flex align-items-center justify-content-between"
            style={{ backgroundColor: "#d1f2e4" }}
          >
            <div>
              <h6 className="mb-1">Buy Apple iPhone</h6>
              <h5 className="text-danger">₹45,000</h5>
              <a href="#" className="text-decoration-underline">
                SHOP NOW
              </a>
            </div>
            <img
              src="https://m.media-amazon.com/images/I/71xb2xkN5qL._SX679_.jpg"
              alt="iPhone 14"
              style={{ height: "70px" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BannerSection;
