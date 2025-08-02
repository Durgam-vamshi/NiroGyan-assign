import React, { useEffect, useState } from "react";
import "./HomePage.css";
import { assets, doctors, specialityData } from "./../../assets/assets";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { FiSearch } from "react-icons/fi";

const HomePage = () => {
  const navigator = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredDoctors, setFilteredDoctors] = useState(doctors);

  useEffect(() => {
    const filtered = doctors.filter((doctor) =>
      doctor.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredDoctors(filtered);
  }, [searchTerm]);

  return (
    <>
      {/* Header Section */}
      <div className="home-header-bg">
        <div className="home-header-flex-row">
          <div className="home-header-flex-left">
            <p className="home-header-main-para">
              Book Appointment <br />
              With Trusted Docter
            </p>
            <div className="flex-row-home">
              <img src={assets.group_profiles} alt="" />
              <p className="home-header-second-para">
                Simply browse through our extensive list of trusted doctors,
                schedule your appointment hassle-free.
              </p>
            </div>
            <button className="home-header-button">
              <a href="#specility">Book appointment</a>
            </button>
          </div>
          <div className="home-header-flex-right">
            <img className="header_img" src={assets.header_img} alt="header_img" />
          </div>
        </div>
      </div>

      {/* Speciality Section */}
      <div className="home-section-two" id="specility">
        <h2 className="home-sec-two-h2">Find by Speciality</h2>
        <p className="home-sec-two-p">
          Simply browse through our extensive list of trusted doctors.
        </p>
        <div className="home-flex-row-sec-2">
          {specialityData.map((item, index) => (
            <div
              onClick={() => {
                navigator(`/docters/${item.speciality}`);
                window.scroll(0, 0);
              }}
              key={index}
              className="each-speciality-home"
            >
              <img
                className="speciality-img-home"
                src={item.image}
                alt={item.speciality}
              />
              <p className="speciality-name-home">{item.speciality}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Search and Doctor List */}
      <div>
        <div className="third-sec-home-top-content">
          <h2 className="font-bold text-3xl pb-2">Top Doctors to Book</h2>
          <p>Simply browse through our extensive list of trusted doctors.</p>
        </div>

        {/* Search Bar */}

        {/* <div className="search-bar-container">
          <div className="search-input-wrapper">
            <input
              type="text"
              placeholder="Search doctor by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />

          </div>
        </div> */}
<div className="search-bar-container">
  <div className="relative w-full max-w-md mx-auto">
    <input
      type="text"
      placeholder="Search doctor by name..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      className="search-input pl-4 pr-10 py-2 w-full border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
    <FiSearch className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-xl" />
  </div>
</div>




        {/* Doctor Cards */}
        <div className="all-docters-containers-home">
          {filteredDoctors.slice(0, 10).map((item, index) => {
            return (
              <div
                key={index}
                className="each-doctor-home"
                onClick={() => {
                  navigator(`/appointment/${item._id}`);
                  window.scroll(0, 0);
                }}
              >
                <img
                  className="doctor-img-home"
                  src={item.image}
                  alt={item.name}
                />
                <div className="doctor-info-home">
                  <p className="doctor-available-home">
                    <span className="dot-span">&#9679; </span> Available
                  </p>
                  <p className="doctor-name-home">{item.name}</p>
                  
                  <p className="inline-block bg-blue-100 text-blue-800 font-semibold text-sm px-3 py-1 rounded-full">
                    {item.speciality}
                  </p>


                </div>
              </div>
            );
          })}
        </div>

        {/* More Button */}
        <div className="home-btn-con">
          <button
            className="home-more-dr-btn"
            onClick={() => {
              navigator("/docters");
              window.scroll(0, 0);
            }}
          >
            More
          </button>
        </div>
      </div>

      {/* Final CTA Section */}
      <div className="fourth-section-home">
        <div className="fourth-section-home-left">
          <p>
            Book Appointment <br /> With 100+ Trusted Doctors
          </p>
          <button onClick={() => navigator("/signup")}>Create account</button>
        </div>
        <div className="fourth-section-home-right">
          <img
            className="fourth-section-home-img"
            src={assets.appointment_img}
            alt="last-home"
          />
        </div>
      </div>
    </>
  );
};

export default HomePage;
