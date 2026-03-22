import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { useContext, useState, useEffect } from "react";
import { ContactsContext } from "..";
import { EmailValidator, PhonenoValidator } from "../../regex/regex";

const ContactEdit = ({ contact, setEditIconShow }) => {
  const { contactsList, setContactsList, formData, setFormData, setShowForm } =
    useContext(ContactsContext);
  // console.log(id,"ididididid")
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  useEffect(() => {
    if (contact) {
      setFormData(contact);
    }
  }, [contact]);
// validation
  const validation = () => {
    let checkDetails = {
      name: false,
      email: false,
      mobile: false,
      address: false,
    };

    let errors = {
      nameError: "",
      emailError: "",
      mobileError: "",
      addressError: "",
    };

    // Name
    if (!formData.name.trim()) {
      errors.nameError = "Name is required";
    } else if (formData.name.trim().length < 3) {
      errors.nameError = "Name must be at least 3 characters";
    } else {
      checkDetails.name = true;
    }

    // Email
    if (!formData.email.trim()) {
      errors.emailError = "Email is required";
    } else if (!EmailValidator(formData.email)) {
      errors.emailError = "Enter a valid email address";
    } else {
      checkDetails.email = true;
    }

    // Mobile
    if (!formData.mobile.trim()) {
      errors.mobileError = "Phone number is required";
    } else if (formData.mobile.length !== 10) {
      errors.mobileError = "Phone number must be 10 digits";
    } else if (!PhonenoValidator(formData.mobile)) {
      errors.mobileError = "Enter a valid 10-digit phone number";
    } else {
      checkDetails.mobile = true;
    }

    // Address
    if (!formData.address.trim()) {
      errors.addressError = "Address is required";
    } else {
      checkDetails.address = true;
    }

    setFormData((prev) => ({
      ...prev,
      ...errors,
    }));

    return Object.values(checkDetails).every((val) => val === true);
  };
  const handleUpdate = (e) => {
    e.preventDefault();
    if (!validation()) return;
    const updatedList = contactsList.map((item) =>
      item.id === formData.id ? formData : item,
    );

    setContactsList(updatedList);
    setEditIconShow(false);
  };
  // cancel
  const handleCancel = () => {
    setEditIconShow(false);
    setFormData({
      name: "",
      nameError: "",
      email: "",
      emailError: "",
      mobile: "",
      mobileError: "",
      address: "",
      addressError: "",
    });
  };

  const handleRest = () => {
    setFormData({
      name: "",
      nameError: "",
      email: "",
      emailError: "",
      mobile: "",
      mobileError: "",
      address: "",
      addressError: "",
    });
  };
  return (
    <div className="modal-overlay">
      <div className="form-container">
        <div className="list-cancel">
          <h2>Edit Contact</h2>
          <FontAwesomeIcon icon={faXmark} onClick={() => handleCancel()} />
        </div>
        {/* name */}
        <div className="form-group">
          <label htmlFor="name">Name :</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={(e) => handleChange(e)}
            placeholder="Enter Your Name"
          />
          {formData.nameError && <span>{formData.nameError}</span>}
        </div>
        {/* email */}
        {/* handleEmailChange */}
        <div className="form-group">
          <label htmlFor="email">Email :</label>
          <input
            type="text"
            id="email"
            name="email"
            value={formData.email}
            onChange={(e) => handleChange(e)}
            placeholder="Enter Your Email"
          />

          {formData.emailError && (
            <p className="text-sm text-red-500">{formData.emailError}</p>
          )}
        </div>

        {/* handlemobile */}
        <div className="form-group">
          <label htmlFor="phone">PhoneNumber :</label>
          <input
            type="text"
            id="phone"
            maxLength={10}
            name="mobile"
            value={formData.mobile}
            placeholder="Enter Your PhoneNumber"
            onChange={(e) => handleChange(e)}
          />
          {formData.mobileError && <span>{formData.mobileError}</span>}
        </div>

        {/* handleAddress */}
        <div className="form-group">
          <label htmlFor="address">Address :</label>
          <input
            type="text"
            id="address"
            name="address"
            value={formData.address}
            onChange={(e) => handleChange(e)}
            placeholder="Enter Your Address"
          />
          {formData.addressError && <span>{formData.addressError}</span>}
        </div>
        {/* update */}
        <div className="form-button">
          <button className="Submit-Button" onClick={(e) => handleUpdate(e)}>
            Update
          </button>
          {/* reset */}
          <button className="Reset-Button" onClick={() => handleRest()}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContactEdit;
