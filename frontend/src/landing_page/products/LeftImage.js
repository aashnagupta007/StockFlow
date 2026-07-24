import React from "react";

function LeftImage({
  imgUrl,
  productName,
  description,
  tryDemo,
  learnMore,
}) {
  return (
    <div className="container py-5">
      <div className="row align-items-center">
        {/* Left Image */}
        <div className="col-md-6 text-center mb-4 mb-md-0">
          <img
            src={imgUrl}
            alt={productName}
            className="img-fluid"
            style={{ maxWidth: "90%" }}
          />
        </div>

        {/* Right Content */}
        <div className="col-md-6">
          <h2 className="fw-semibold mb-4">{productName}</h2>

          <p className="text-muted lh-lg">
            {description}
          </p>

          <div className="d-flex gap-4 mt-4">
            {tryDemo && (
              <div>
                <a
                  href={tryDemo}
                  className="text-decoration-none fw-semibold fs-6"
                >
                  Try Demo
                  <i className="fa-solid fa-arrow-right-long ms-1"></i>
                </a>
              </div>
            )}

            {learnMore && (
              <div>
                <a
                  href={learnMore}
                  className="text-decoration-none fw-semibold fs-6"
                >
                  Learn More
                  <i className="fa-solid fa-arrow-right-long ms-1"></i>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftImage;