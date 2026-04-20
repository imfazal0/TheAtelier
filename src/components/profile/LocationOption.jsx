import { RiArrowRightSLine, RiRoadMapLine } from '@remixicon/react'
import React, { useRef, useState } from 'react'
import { db } from '../../../firebase/config';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';

const LocationOption = ({uid , existingData , profileData}) => {
  
  const [DlLocation, setDlLocation] = useState(false);

  const [formData, setFormData] = useState({
    fullName:profileData?.fullName ||  "",
    mobileNumber: profileData?.mobileNumber || "",
    streetAddress: existingData?.streetAddress || "",
    pincode:existingData?.pincode || "",
    city: existingData?.city || "",
    state: existingData?.state || ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const formRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePincodeChange = async (e) => {
    const value = e.target.value;

    if (!/^\d*$/.test(value)) return;

    setFormData(prev => ({
      ...prev,
      pincode: value
    }));

    if (value.length === 6) {
      setLoading(true);
      try {
        const res = await fetch(`https://api.postalpincode.in/pincode/${value}`);
        const data = await res.json();

        if (data[0].Status === "Success") {
          const postOffice = data[0].PostOffice[0];

          setFormData(prev => ({
            ...prev,
            city: postOffice.District,
            state: postOffice.State
          }));

          setError("");
        } else {
          setFormData(prev => ({
            ...prev,
            city: "",
            state: ""
          }));
          setError("Invalid PIN Code");
        }
      } catch (err) {
        setError("Network error. Try again.");
      } finally {
        setLoading(false);
      }
    } else {
      setFormData(prev => ({
        ...prev,
        city: "",
        state: ""
      }));
    }
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  const { fullName, mobileNumber, streetAddress, pincode, city, state } = formData;

  if (!fullName.trim()) return setError("Enter full name");
  if (!/^\d{10}$/.test(mobileNumber)) return setError("Enter valid 10-digit mobile number");
  if (!streetAddress.trim()) return setError("Enter street address");
  if (pincode.length !== 6) return setError("Enter valid PIN code");
  if (!city || !state) return setError("Invalid location data");

  try {
    await setDoc(
      doc(db, "users", uid),
      {
        profile: {
          fullName,
          mobileNumber
        },
        address: {
          streetAddress,
          pincode,
          city,
          state,
          updatedAt: serverTimestamp()
        },
      },
      { merge: true }
    );

    setError("");
    setDlLocation(false);

  } catch (err) {
    setError("Failed to save. Try again.");
    console.log(err);
    
  }
};

  return (
    <>
      <section className='relative w-full min-h-[10vh] bg-gray-600/10 p-5  default-text rounded-xl'>
        <div
          className='absolute inset-0 cursor-pointer'
          onClick={() => setDlLocation(true)}
        />
        <div className='text-2xl flex items-center justify-between gap-3 text-center'>
          <RiRoadMapLine className='bg-gray-600/20 w-12 h-12 p-2 rounded-xl' />
            {existingData?.city.length ? existingData?.city : ' Add Delivery Locations' }
          <RiArrowRightSLine />
        </div>
        <div>
            {existingData?.streetAddress.length ? existingData?.streetAddress : 'Update Delivery Location to get fast and secure delivery' }
          
        </div>
      </section>

      {DlLocation && (
        <section className='fixed inset-0 bg-yellow-50 overflow-y-auto py-[10vh] z-50'>
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className='flex flex-col px-10 text-gray-700 font-semibold'
          >
            <label className='py-2 text-lg'>Full Name</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder='e.g. John Doe'
              className='bg-gray-200 outline-0 text-xl h-[6vh] rounded-xl px-4'
              maxLength={30}
            />

            <label className='py-2 text-lg mt-4'>Mobile Number</label>
            <input
              type="text"
              name="mobileNumber"
              value={formData.mobileNumber}
              onChange={(e) => {
                if (!/^\d*$/.test(e.target.value)) return;
                handleChange(e);
              }}
              maxLength={10}
              placeholder='10 digit number'
              className='bg-gray-200 outline-0 text-xl h-[6vh] rounded-xl px-4'
            />

            <label className='py-2 text-lg mt-4'>Street Address</label>
            <input
              type="text"
              name="streetAddress"
              value={formData.streetAddress}
              onChange={handleChange}
              placeholder='e.g. Bada Chowk'
              className='bg-gray-200 outline-0 text-xl h-[6vh] rounded-xl px-4'
            />

            <label className='py-2 text-lg mt-4'>PIN Code</label>
            <input
              type="text"
              name="pincode"
              value={formData.pincode}
              onChange={handlePincodeChange}
              maxLength={6}
              placeholder='6 digit PIN'
              className='bg-gray-200 outline-0 text-xl h-[6vh] rounded-xl px-4'
            />

            {loading && <p className="text-sm mt-1">Fetching location...</p>}

            <label className='py-2 text-lg mt-4'>City</label>
            <input
              type="text"
              value={formData.city}
              readOnly
              placeholder='Auto-filled'
              className='bg-gray-300 h-[6vh] rounded-xl px-4 cursor-not-allowed'
            />

            <label className='py-2 text-lg mt-4'>State</label>
            <input
              type="text"
              value={formData.state}
              readOnly
              placeholder='Auto-filled'
              className='bg-gray-300 h-[6vh] rounded-xl px-4 cursor-not-allowed'
            />

            {error && <p className="text-red-500 mt-3">{error}</p>}

            <button className='default text-white p-3 rounded-xl mt-5'>
              Save Details
            </button>
          </form>
        </section>
      )}
    </>
  );
};

export default LocationOption;