import React from "react";

function RightImage({
  imgUrl,
  productName,
  description,
  learnMore,
  maxWidth = "90%",
}) {
  return (
    <div className="container py-5">
      <div className="row align-items-center">
        {/* Left Content */}
        <div className="col-md-6">
          <h2 className="fw-semibold mb-4">{productName}</h2>

          <p className="text-muted lh-lg">
            {description}
          </p>

          {learnMore && (
            <div className="mt-4">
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

        {/* Right Image */}
        <div className="col-md-6 text-center mt-4 mt-md-0">
          <img
            src={imgUrl}
            alt={productName}
            className="img-fluid"
            style={{ maxWidth }}
          />
        </div>
      </div>
    </div>
  );
}

export default RightImage;