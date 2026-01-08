import { useState } from "react";   
const Form = () => {
    const [error, setError] = useState({});
    const [formData, setFormData] = useState({
        username: "", gender: "", accepted:false
    });
    const users =["nikhil","john","doe"];

    const handleChange = (e) => {
        const { name, value,type,checked} = e.target;
        setFormData(prev => ({ ...prev, [name]:type==="checkbox" ? checked: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newError = {};
        if (!formData.username){
            newError.username="Username is required";
        }
        if(!formData.gender ){
            newError.dender="please select gender"
        }
        if( !formData.accepted) {
            newError.accepted="You must accept the terms"
        }
            if(object.keys(newError).length >0){
                setError(newError);
                return;
        }
        setError({});
        alert("Form submitted successfully");
        
        setFormData({
        username:" ",
        gender: " ",
        accepted: false
    })
    };

   

    return (
        <form onSubmit={handleSubmit}>
            <h3>Registration Form</h3>
            {/*Text INPUT */}

            <input 
            type="text"
            name="username"
            placeholder="Enter Username"
            value={formData.username}
            onChange={handleChange}
            />
            <br/> <br/>
            {/* RADIO BUTTONS */}
            <label>
            <input
            type ="radio"
            name="gender"
            value= "male"
            checked={formData.gender === "male" }
            onChange={handleChange}
            /> Male</label>
            <label>
                <input
                type="radio"
                name="gender"
                value="female"
                checked={formData.gender === "female"}
                onChange={handleChange}
                /> Female</label>
                <br/> <br/>
            {/* CHECKBOX */}
            <label>
            <input
            type="checkbox"
            name="accepted"
            checked={formData.accepted}
            onChange={handleChange}
            /> I accept the terms and conditions</label>
            <br/> <br/>
            <button type="submit">Submit</button> 
            <br></br>
            <ul>
                {users.map(user=>(<li>{user}</li>))}
                </ul>
        </form>
    );

};
export default Form;