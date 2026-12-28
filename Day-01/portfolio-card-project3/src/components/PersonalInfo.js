// components/PersonalInfo.js

function PersonalInfo(){
    
    const name="Mukesh Sagar";
    const role = "Front End Delevoper";
    const location = "Chandigarh, Punjab";
    const email = "Mukesh37997@gmail.com";

    return (
        <div className="personal-info">
            <h2 className="name">{name}</h2>
            <p className="role">{role}</p>
            <p className="location">{location}</p>
            <p classname="email">{email}</p>
        </div>
    );
}

export default PersonalInfo;