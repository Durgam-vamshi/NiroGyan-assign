import React, { useContext } from "react";
import "./MyAppointment.css";
import { doctors } from "./../../assets/assets";
import { StoreContext } from "../../context/StoreContext";

const MyAppointment = () => {
  const { appointmentList } = useContext(StoreContext);

  return (
    <div className="px-4 py-6 max-w-5xl mx-auto">
      <p className="text-2xl font-bold mb-4 text-center">My Appointments</p>
      <hr className="mb-6" />
      {appointmentList.length > 0 ? (
        <div className="space-y-6">
          {appointmentList.map((item, index) => {
            const doctor = item.doctordetails;

            return (
              <div
                key={index}
                className="flex flex-col md:flex-row md:items-start gap-4 md:gap-6 border-b pb-6"
              >
                <img
                  className="w-32 h-32 md:w-40 md:h-40 rounded-xl object-cover mx-auto md:mx-0"
                  src={doctor.image}
                  alt={doctor.name}
                />
                <div className="flex-1 space-y-2">
                  <p className="text-xl font-semibold text-center md:text-left">{doctor.name}</p>
                  <p className="text-sm text-gray-600 text-center md:text-left">{doctor.degree}</p>
                  <p className="text-sm text-blue-600 font-semibold text-center md:text-left">
                    {doctor.speciality}
                  </p>
                  <p className="text-sm text-gray-500 text-center md:text-left">
                    {doctor.experience} Experience
                  </p>
                  <p className="text-sm text-center md:text-left">
                    <span className="font-semibold">Fees:</span>{" "}
                    <span className="text-green-600 font-bold">${doctor.fees}</span>
                  </p>
                  <p className="text-sm text-gray-700 text-center md:text-left">
                    <span className="font-semibold">About:</span> {doctor.about}
                  </p>
                  <div className="text-sm text-gray-600 text-center md:text-left">
                    <p className="font-semibold mt-2">Address:</p>
                    <p>
                      {doctor.address.line1}, {doctor.address.line2}
                    </p>
                  </div>
                  <p className="text-sm text-gray-700 text-center md:text-left">
                    <span className="font-semibold">Appointment Slot:</span>{" "}
                    {item.day}, {item.time}
                  </p>
                </div>
                <div className="flex md:flex-col gap-2 justify-center mt-4 md:mt-0">
                  <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm">
                    Cancel Appointment
                  </button>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm">
                    Pay Here
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center text-gray-600 mt-6">
          <h1 className="text-xl">No appointments yet.</h1>
        </div>
      )}
    </div>
  );
};

export default MyAppointment;
