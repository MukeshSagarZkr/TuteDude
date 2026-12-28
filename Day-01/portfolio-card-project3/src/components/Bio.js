// components/Bio.js

function Bio() {
    const bioText="I am a passionate developer with experience in creating dynamic web applications. I enjoy working with modern web technologies and continuously learning new skills to enhance my development capabilities. My goal is to build user-friendly and efficient applications that provide value to users.";
    const skills =["JavaScript", "React", "Node.js", "Python", "HTML", "CSS", "MongoDB", "Express.js", "Git", "RESTful APIs"];
    return (
        <div className="bio-section">
            <h2>About Me</h2>
            <p className="bio-text">{bioText}</p>
            <h3>Skills</h3>
            <div className="skills-container">
                {skills.map((skill, index) => 
                (
                    <span key={index} className="skill-tag">
                        {skill}
                    </span>
                ))}
            </div>
        </div>
    );
}

export default Bio;