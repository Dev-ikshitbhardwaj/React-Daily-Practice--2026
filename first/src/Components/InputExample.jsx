import React, { useState } from "react";

export default function InputExample() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [designation, setDesignation] = useState("");
  const [salary, setSalary] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");

  function postData() {
    alert(`
Name: ${name}
Email: ${email}
Phone: ${phone}
Designation: ${designation}
Salary: ${salary}
City: ${city}
State: ${state}
    `);
  }

  return (
    <div className="main">
      <div className="center">
        <h1>Input Example from User</h1>

        <h2>Name = {name}</h2>
        <h2>Email = {email}</h2>
        <h2>Phone = {phone}</h2>
        <h2>Designation = {designation}</h2>
        <h2>Salary = {salary}</h2>
        <h2>City = {city}</h2>
        <h2>State = {state}</h2>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full Name"
        />

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email Address"
        />

        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone Number"
        />

        <input
          type="text"
          value={designation}
          onChange={(e) => setDesignation(e.target.value)}
          placeholder="Designation"
        />

        <input
          type="number"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
          placeholder="Salary"
        />

        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="City"
        />

        <input
          type="text"
          value={state}
          onChange={(e) => setState(e.target.value)}
          placeholder="State"
        />

        <button onClick={postData}>Submit</button>
      </div>
    </div>
  );
}
// ! we can also write like this and add form tag because 
// jab tak form pura fill nahi hoga tub tak submite nahi hoga nad submite karne par form reload nahi hoga

import React, { useState } from "react";
import "../App.css";

export default function InputExample() {
  const [data, setData] = useState({
    name: "",
    email: "",
    phone: "",
    designation: "",
    salary: "",
    city: "",
    state: "",
  });

  function getInputData(e) {
    const { name, value } = e.target;

    setData({ ...data, [name]: value });
  }

  function postData(e) {
    e.preventDefault();

    alert(`
Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}
Designation: ${data.designation}
Salary: ${data.salary}
City: ${data.city}
State: ${data.state}
    `);
  }

  return (
    <div className="main">
      <div className="center">
        <h1>Input Example from User</h1>

        <h2>Name = {data.name}</h2>
        <h2>Email = {data.email}</h2>
        <h2>Phone = {data.phone}</h2>
        <h2>Designation = {data.designation}</h2>
        <h2>Salary = {data.salary}</h2>
        <h2>City = {data.city}</h2>
        <h2>State = {data.state}</h2>

        <form onSubmit={postData}>
          <input
            type="text"
            name="name"
            value={data.name}
            onChange={getInputData}
            placeholder="Full Name"
          />

          <input
            type="email"
            name="email"
            value={data.email}
            onChange={getInputData}
            placeholder="Email Address"
          />

          <input
            type="tel"
            name="phone"
            value={data.phone}
            onChange={getInputData}
            placeholder="Phone Number"
          />

          <input
            type="text"
            name="designation"
            value={data.designation}
            onChange={getInputData}
            placeholder="Designation"
          />

          <input
            type="number"
            name="salary"
            value={data.salary}
            onChange={getInputData}
            placeholder="Salary"
          />

          <input
            type="text"
            name="city"
            value={data.city}
            onChange={getInputData}
            placeholder="City"
          />

          <input
            type="text"
            name="state"
            value={data.state}
            onChange={getInputData}
            placeholder="State"
          />

          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
}

// * ===========================================
// *  Inpute form user and than submite buttoen
// * ===========================================
export default function InputExample() {
  let [name, setName] = useState("");
  function postData() {
    alert(`Hello: ${name}`);
  }
  return (
    <>
      <div className="main">
        <div className="center">
          <h1>Input Exaple from user</h1>
          <h2>name = {name}</h2>
          <input
            type="text"
            name="name"
            onChange={(e) => setName(e.target.value)}
            placeholder="Full Name"
          />
          <button onClick={postData}>Submite</button>
        </div>
      </div>
    </>
  );
}
