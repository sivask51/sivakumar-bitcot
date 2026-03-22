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