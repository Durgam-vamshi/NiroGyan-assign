import React, { useState, useEffect, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { doctors } from "../../assets/assets";
import { assets } from "./../../assets/assets";
import Cookies from "js-cookie";
import { toast } from "react-toastify";
import { StoreContext } from "../../context/StoreContext";
import "./SpecificityDocter.css";

const SpecificityDocter = () => {
  const [docSlots, SetDocSlots] = useState([]);
  const [slotIndex, SetSlotIndex] = useState(0);
  const [slotTime, SetSlotTime] = useState("");
  const [formData, setFormData] = useState({ name: "", email: "" });

  const daysOfList = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  const { specificity } = useParams();
  const navigator = useNavigate();
  const { appointmentList, SetAppointmentList } = useContext(StoreContext);

  const doctor = doctors.find((doc) => doc._id === specificity);
  const relatedDocters = doctors.filter(
    (doc) => doc.speciality === doctor.speciality && doc._id !== specificity
  );

  const getAvailableSlots = async () => {
    SetDocSlots([]);
    let today = new Date();
    for (let i = 0; i < 7; i++) {
      let currentDate = new Date(today);
      currentDate.setDate(today.getDate() + i);

      let endTime = new Date();
      endTime.setDate(today.getDate() + i);
      endTime.setHours(21, 0, 0, 0);

      if (today.getDate() === currentDate.getDate()) {
        currentDate.setHours(currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10);
        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0);
      } else {
        currentDate.setHours(10);
        currentDate.setMinutes(0);
      }

      let timeSlots = [];
      while (currentDate < endTime) {
        let formatedTime = currentDate.toLocaleString([], {
          hour: "2-digit",
          minute: "2-digit",
        });
        timeSlots.push({
          datetime: new Date(currentDate),
          time: formatedTime,
        });
        currentDate.setMinutes(currentDate.getMinutes() + 30);
      }
      SetDocSlots((prev) => [...prev, timeSlots]);
    }
  };

  useEffect(() => {
    getAvailableSlots();
  }, [doctor]);

  const token = Cookies.get("token");

  const handleFormChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleApplication = () => {
    if (!token) {
      toast.error("Please login to book an appointment");
      navigator("/signup");
      return;
    }

    const { name, email } = formData;

    if (!name || !email || !slotTime) {
      toast.error("All fields and slot are required!");
      return;
    }

    toast.success("Appointment confirmed!");

    const appointment = {
      name,
      email,
      day: daysOfList[slotIndex],
      time: slotTime,
      doctordetails: { ...doctor },
    };

    SetAppointmentList((prev) => [...prev, appointment]);

    // Reset
    setFormData({ name: "", email: "" });
    SetSlotTime("");
  };

  // Derived availability: turns green when all inputs filled
  const isTemporarilyAvailable = formData.name && formData.email && slotTime;

  return (
    <div className="p-4 max-w-7xl mx-auto">
      {/* Doctor Info */}
      <div className="flex flex-col md:flex-row gap-6">
        <img src={doctor.image} alt={doctor.name} className="w-full md:w-1/3 rounded-xl shadow" />
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-2">
            <span className={`w-3 h-3 rounded-full ${isTemporarilyAvailable ? "bg-green-500" : "bg-red-500"}`}></span>
            <span className={`${isTemporarilyAvailable ? "text-green-600" : "text-red-600"}`}>
              {isTemporarilyAvailable ? "Available" : "Not Available"}
            </span>
          </div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            {doctor.name}
            <img src={assets.verified_icon} alt="verified" className="w-5 h-5" />
          </h2>
          <p className="text-gray-600 pb-3">
            {doctor.degree} -{" "}
            <span className="bg-blue-100 text-blue-800 font-semibold px-2 py-1 rounded ">
              {doctor.speciality}
            </span>
          </p>
          <p className="bg-blue-100 text-blue-700 inline-block px-3 py-1 rounded-full text-sm">{doctor.experience}</p>
          <p className="mt-4 font-semibold">About:</p>
          <p className="text-gray-700">{doctor.about}</p>
          <p className="font-semibold mt-2">
            Appointment Fee: <span className="text-green-600">${doctor.fees}</span>
          </p>
        </div>
      </div>

      {/* Slot Selection */}
      <div className="mt-10">
        <h3 className="text-xl font-bold mb-4">Select Slot</h3>
        <div className="flex gap-3 overflow-x-auto">
          {docSlots.map((item, index) => (
            <div
              key={index}
              onClick={() => SetSlotIndex(index)}
              className={`min-w-[60px] p-2 rounded text-center cursor-pointer
              ${slotIndex === index ? "bg-blue-600 text-white" : "bg-gray-100 hover:bg-gray-200"}`}
            >
              <p className="font-semibold">{item[0] && daysOfList[item[0].datetime.getDay()]}</p>
              <p>{item[0] && item[0].datetime.getDate()}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 mt-4">
          {docSlots[slotIndex]?.map((item, idx) => (
            <button
              key={idx}
              onClick={() => SetSlotTime(item.time)}
              className={`px-4 py-2 rounded-full border 
              ${slotTime === item.time ? "bg-blue-600 text-white" : "bg-white hover:bg-blue-50"}`}
            >
              {item.time.toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Appointment Form */}
      <div className="mt-10">
        <h3 className="text-xl font-bold mb-6 text-center">Book Appointment</h3>
        <div className="max-w-xl mx-auto bg-white p-6 rounded-lg shadow grid gap-4">
          <input
            name="name"
            value={formData.name}
            onChange={handleFormChange}
            placeholder="Patient Name"
            className="border p-3 rounded w-full text-base"
          />
          <input
            name="email"
            type="email"
            value={formData.email}
            onChange={handleFormChange}
            placeholder="Email"
            className="border p-3 rounded w-full text-base"
          />
          <button
            onClick={handleApplication}
            className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition w-full font-medium"
          >
            Confirm Appointment
          </button>
        </div>
      </div>

      {/* Related Doctors */}
      <div className="mt-14">
        <h3 className="text-2xl font-semibold">Related Doctors</h3>
        <p className="text-gray-500">Explore more doctors in this specialty.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
          {relatedDocters.map((item, index) => (
            <div
              key={index}
              onClick={() => navigator(`/appointment/${item._id}`)}
              className="p-4 rounded-xl border hover:shadow cursor-pointer transition"
            >
              <img src={item.image} alt={item.name} className="w-full h-48 object-cover rounded-md" />
              <div className="mt-2 space-y-1">
                <p className="text-green-600 text-sm">
                  <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-1"></span> Available
                </p>
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-blue-800 font-semibold">{item.speciality}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SpecificityDocter;












