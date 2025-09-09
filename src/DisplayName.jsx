import { useState } from "react";

export default function DisplayName() {

    const [fullName, setFullName] = useState({ firstName: "", lastName: "" });
    const [submittedName, setSubmittedName] = useState("");

    const handleChange = (e) => {
        setFullName((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmittedName(`${fullName.firstName} ${fullName.lastName}`);
    }

    return <div>
        <h1 style={{ textAlign: "left" }}>Full Name Display</h1>

        <form action="" onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "10px" }}>

            <div>
                <label htmlFor="firstName">First Name:</label>
                <input type="text" id="firstName" required name="firstName" onChange={(e) => handleChange(e)} /><br />
            </div>

            <div>
                <label htmlFor="lastName">Last Name:</label>
                <input type="text" id="lastName" required name="lastName" onChange={(e) => handleChange(e)} /><br />
            </div>

            <button type="submit">Submit</button>
        </form>
        {submittedName && <div id="display-name" style={{ display: "flex", justifyContent: "flex-start", marginTop: "20px" }}>
            <div>
                Full Name: <span id="name-output">{submittedName}</span>
            </div>
        </div>}

    </div>;
}