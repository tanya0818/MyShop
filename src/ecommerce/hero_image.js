import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

export default function HeroCarousel() {
    return (
        <div className="container my-3">
            <div id="mainCarousel" className="carousel slide" data-bs-ride="carousel" data-bs-interval="1000">
                <div className="carousel-inner rounded">

                    {/* Slide 1 */}
                    <div className="carousel-item active">
                        <img
                            src="https://serviceapi.spicezgold.com/download/1751685164864_NewProject(10).jpg"
                            className="d-block w-100"
                            alt="Deal 1"
                        />
                    </div>

                    {/* Slide 2 */}
                    <div className="carousel-item">
                        <img
                            src="https://serviceapi.spicezgold.com/download/1751685130717_NewProject(8).jpg"
                            className="d-block w-100"
                            alt="Deal 2"
                        />
                    </div>

                    <div className="carousel-item">
                        <img
                            src="https://serviceapi.spicezgold.com/download/1751685144346_NewProject(11).jpg"
                            className="d-block w-100"
                            alt="Deal 3"
                        />
                    </div>

                    <div className="carousel-item">
                        <img
                            src="https://serviceapi.spicezgold.com/download/1748955932914_NewProject(1).jpg"
                            className="d-block w-100"
                            alt="Deal 4"
                        />
                    </div>

                    <div className="carousel-item">
                        <img
                            src="https://serviceapi.spicezgold.com/download/1748955908049_NewProject(13).jpg"
                            className="d-block w-100"
                            alt="Deal 5"
                        />
                    </div>

                </div>

                {/* Controls */}
                <button
                    className="carousel-control-prev custom-carousel-btn"
                    type="button"
                    data-bs-target="#mainCarousel"
                    data-bs-slide="prev"
                >
                    <span className="carousel-control-prev-icon"></span>
                    <span className="visually-hidden">Previous</span>
                </button>

                <button
                    className="carousel-control-next custom-carousel-btn"
                    type="button"
                    data-bs-target="#mainCarousel"
                    data-bs-slide="next"
                >
                    <span className="carousel-control-next-icon"></span>
                    <span className="visually-hidden">Next</span>
                </button>

            </div>
        </div>
    );
}
