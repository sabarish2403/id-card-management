import { useState } from "react";
import Sample from "./Sample";
import "./TwoWayBind.css";

function TwoWayBind() {
    const [name, setName] = useState({
        company_name: "",
        company_slogan: "",
        user_name: "",
        position: "",
        mobile: "",
        email: "",
        website: "",
        address: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setName((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <>
            <h1 className="title">Company Details Form</h1>

            <div className="container">

              
                <div className="left">
                    <div className="form">
                        <label>Company Name</label>
                        <input
                            type="text"
                            name="company_name"
                            value={name.company_name}
                            onChange={handleChange}
                            placeholder="Enter Company Name"
                        />

                        <label>Company Slogan</label>
                        <input
                            type="text"
                            name="company_slogan"
                            value={name.company_slogan}
                            onChange={handleChange}
                            placeholder="Enter Company Slogan"
                        />

                        <label>Name</label>
                        <input
                            type="text"
                            name="user_name"
                            value={name.user_name}
                            onChange={handleChange}
                            placeholder="Enter Name"
                        />

                        <label>Position</label>
                        <input
                            type="text"
                            name="position"
                            value={name.position}
                            onChange={handleChange}
                            placeholder="Enter Position"
                        />

                        <label>Mobile</label>
                        <input
                            type="text"
                            name="mobile"
                            value={name.mobile}
                            onChange={handleChange}
                            placeholder="Enter Mobile"
                        />

                        <label>Email</label>
                        <input
                            type="text"
                            name="email"
                            value={name.email}
                            onChange={handleChange}
                            placeholder="Enter Email"
                        />

                        <label>Website</label>
                        <input
                            type="text"
                            name="website"
                            value={name.website}
                            onChange={handleChange}
                            placeholder="Enter Website"
                        />

                        <label>Address</label>
                        <input
                            type="text"
                            name="address"
                            value={name.address}
                            onChange={handleChange}
                            placeholder="Enter Address"
                        />

                       
                    </div>
                </div>
                <div className="right">
                    <Sample data={name} />
                </div>

            </div>
        </>
    );
}

export default TwoWayBind;