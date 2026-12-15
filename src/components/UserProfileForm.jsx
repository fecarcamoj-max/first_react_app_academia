import { useState } from "react";

function UserProfileForm() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const formValues = {
      firstName: firstName,
      lastName: lastName,
      email: email,
      city: city,
      phoneNumber: phoneNumber,
    };

    console.log(formValues);

    if (
      firstName.trim() === "" ||
      lastName.trim() === "" ||
      email.trim() === "" ||
      city.trim() === "" ||
      phoneNumber.trim() === ""
    ) {
      alert("Por favor, completa todos los campos");
      return;
    }

    const namePattern = /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]+$/;
    if (firstName.trim().length < 2 || !namePattern.test(firstName.trim())) {
      alert("Por favor, ingresa un nombre válido (solo letras y mínimo 2 caracteres)");
      return;
    }

    if (lastName.trim().length < 2 || !namePattern.test(lastName.trim())) {
      alert("Por favor, ingresa un apellido válido (solo letras y mínimo 2 caracteres)");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      alert("Por favor, ingresa un correo electrónico válido");
      return;
    }

    const phonePattern = /^\+569\d{8}$/;
    if (!phonePattern.test(phoneNumber.trim())) {
      alert("Por favor, ingresa un teléfono chileno válido (+56912345678)");
      return;
    }

    // Envío a servidor...
    alert("Formulario enviado con éxito");
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>User Profile Form</h2>

      <div>
        <label htmlFor="firstName">First name:</label>
        <input
          id="firstName"
          type="text"
          value={firstName}
          onChange={(event) => setFirstName(event.target.value)}
        />
      </div>

      <div>
        <label htmlFor="lastName">Last name:</label>
        <input
          id="lastName"
          type="text"
          value={lastName}
          onChange={(event) => setLastName(event.target.value)}
        />
      </div>

      <div>
        <label htmlFor="email">Email:</label>
        <input
          id="email"
          type="text"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </div>

      <div>
        <label htmlFor="city">City:</label>
        <select
          id="city"
          value={city}
          onChange={(event) => setCity(event.target.value)}
        >
          <option value="">Selecciona una ciudad</option>
          <option value="Santiago">Santiago</option>
          <option value="Valparaíso">Valparaíso</option>
          <option value="Concepción">Concepción</option>
          <option value="La Serena">La Serena</option>
          <option value="Antofagasta">Antofagasta</option>
          <option value="Temuco">Temuco</option>
          <option value="Rancagua">Rancagua</option>
          <option value="Iquique">Iquique</option>
          <option value="Puerto Montt">Puerto Montt</option>
          <option value="Arica">Arica</option>
        </select>
      </div>

      <div>
        <label htmlFor="phoneNumber">Phone number:</label>
        <input
          id="phoneNumber"
          type="text"
          value={phoneNumber}
          onChange={(event) => setPhoneNumber(event.target.value)}
        />
      </div>

      <button type="submit">Submit</button>
    </form>
  );
}

export default UserProfileForm;
