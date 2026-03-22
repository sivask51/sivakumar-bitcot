import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
 import "./AddContactForm.css";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { useContext, useState } from "react";
import { ContactsContext } from "..";
import { EmailValidator, PhonenoValidator } from "../../regex/regex";

const AddContactForm = () => {
  const { setShowForm, contactsList, setContactsList, formData, setFormData } =
    useContext(ContactsContext);

  console.log("formDataformDataformDataformData", formData);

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

  const handleCancel = () => {
    setShowForm(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log(name, value, "sfdgsdfgfsdfgfsd");
    setFormData((pre) => ({ ...pre, [name]: value }));
  };

  const getNextId = () => {
    const lastItem = contactsList[contactsList.length - 1];
    return lastItem ? lastItem.id + 1 : 1;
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

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validation()) return;

    const newContact = {
      id: getNextId(),
      ...formData,
    };

    setContactsList([...contactsList, newContact]);
    setShowForm(false);
  };

  return (
    <div className="modal-overlay">
      <div className="form-container">
        <div className="list-cancel">
          <h2>Add Contact</h2>
          <FontAwesomeIcon icon={faXmark} onClick={() => handleCancel()} />
        </div>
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
            onChange={(e) => handleChange(e)}
            placeholder="Enter Your PhoneNumber"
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
        <div className="form-button">
          <button className="Submit-Button" onClick={(e) => handleSubmit(e)}>
            Submit
          </button>
          <button className="Reset-Button" onClick={() => handleRest()}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddContactForm;

 