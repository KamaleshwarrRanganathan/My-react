import React, { useState, useRef, useEffect } from 'react';

const RegistrationForm = ({ addUser }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dob: '',
    department: '',
    description: '',
  });

  const [errors, setErrors] = useState({});

  const inputRefs = {
    firstName: useRef(null),
    lastName: useRef(null),
    email: useRef(null),
    phone: useRef(null),
    dob: useRef(null),
    department: useRef(null),
    description: useRef(null),
  };

  useEffect(() => {
    inputRefs.firstName.current.focus();
  }, []);

  const validateField = (name, value) => {
    switch (name) {
      case 'email':
        if (!value) return 'Email is required.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Invalid email format.';
        break;
      case 'phone':
        if (!value) return 'Phone number is required.';
        if (!/^\d{10}$/.test(value)) return 'Phone number must be 10 digits.';
        break;
      default:
        return '';
    }
    return '';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    const errorMsg = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: errorMsg }));
  };

  const handleKeyDown = (e, fieldName) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const fields = Object.keys(inputRefs);
      const currentIndex = fields.indexOf(fieldName);
      const nextField = fields[currentIndex + 1];
      if (nextField && inputRefs[nextField].current) {
        inputRefs[nextField].current.focus();
      }
    }
  };

  const validateForm = () => {
    const newErrors = {};
    const { firstName, lastName, email, phone, dob, department, description } = formData;

    if (!firstName) newErrors.firstName = "First name is required.";
    if (!lastName) newErrors.lastName = "Last name is required.";
    newErrors.email = validateField('email', email);
    newErrors.phone = validateField('phone', phone);
    if (!dob) newErrors.dob = "Date of birth is required.";
    if (!department) newErrors.department = "Please select a department.";
    if (!description) newErrors.description = "Description is required.";

    setErrors(newErrors);
    return Object.values(newErrors).every(error => error === '');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      addUser(formData);
      alert("Registration successful!");
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        dob: '',
        department: '',
        description: '',
      });
      setErrors({});
      inputRefs.firstName.current.focus();
    }
  };

  const getInputClass = (field) => {
    return errors[field] ? 'input-error' : '';
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <input
        ref={inputRefs.firstName}
        name="firstName"
        placeholder="First Name"
        value={formData.firstName}
        onChange={handleChange}
        onKeyDown={(e) => handleKeyDown(e, 'firstName')}
        className={getInputClass('firstName')}
      />
      {errors.firstName && <p className="error">{errors.firstName}</p>}

      <input
        ref={inputRefs.lastName}
        name="lastName"
        placeholder="Last Name"
        value={formData.lastName}
        onChange={handleChange}
        onKeyDown={(e) => handleKeyDown(e, 'lastName')}
        className={getInputClass('lastName')}
      />
      {errors.lastName && <p className="error">{errors.lastName}</p>}

      <input
        ref={inputRefs.email}
        name="email"
        type="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        onKeyDown={(e) => handleKeyDown(e, 'email')}
        className={getInputClass('email')}
      />
      {errors.email && <p className="error">{errors.email}</p>}

      <input
        ref={inputRefs.phone}
        name="phone"
        type="tel"
        placeholder="Phone Number"
        value={formData.phone}
        onChange={handleChange}
        onKeyDown={(e) => handleKeyDown(e, 'phone')}
        className={getInputClass('phone')}
      />
      {errors.phone && <p className="error">{errors.phone}</p>}

      <input
        ref={inputRefs.dob}
        name="dob"
        type="date"
        value={formData.dob}
        onChange={handleChange}
        onKeyDown={(e) => handleKeyDown(e, 'dob')}
        className={getInputClass('dob')}
      />
      {errors.dob && <p className="error">{errors.dob}</p>}

      <select
        ref={inputRefs.department}
        name="department"
        value={formData.department}
        onChange={handleChange}
        onKeyDown={(e) => handleKeyDown(e, 'department')}
        className={getInputClass('department')}
      >
        <option value="">Select Department</option>
        <option value="CSE">Computer Science and Engineering</option>
        <option value="IT">Information Technology</option>
        <option value="AIDS">Artificial intelligence and Date Science</option>
        <option value="ECE">Electronics and Communication Engineering</option>
        <option value="MECH">Mechenical</option>
        <option value="CIVIL">Civil</option>
        <option value="EEE">Electrical and Electronics Engineering</option>
      </select>
      {errors.department && <p className="error">{errors.department}</p>}

      <textarea
        ref={inputRefs.description}
        name="description"
        placeholder="Short Description"
        value={formData.description}
        onChange={handleChange}
        onKeyDown={(e) => handleKeyDown(e, 'description')}
        className={getInputClass('description')}
      />
      {errors.description && <p className="error">{errors.description}</p>}

      <button type="submit">Submit</button>
    </form>
  );
};

export default RegistrationForm;