import { useState } from "react";

function Dashboard() {
  const [membershipId, setMembershipId] = useState("");
  const [profile, setProfile] = useState(null);

  const fetchProfile = async () => {
    const res = await fetch(`http://127.0.0.1:8000/api/user/${membershipId}/`);
    const data = await res.json();
    if (res.ok) {
      setProfile(data);
    } else {
      alert("User not found");
    }
  };

  return (
    <div className="p-10 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Candidate Dashboard</h1>

      {/* Search by Membership ID */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Enter Membership ID"
          value={membershipId}
          onChange={(e) => setMembershipId(e.target.value)}
          className="border p-2 mr-2"
        />
        <button
          onClick={fetchProfile}
          className="bg-blue-500 text-white px-4 py-2"
        >
          Search
        </button>
      </div>

      {/* Display Profile */}
      {profile && (
        <div className="bg-gray-100 p-6 rounded shadow">
          <h2 className="text-xl font-semibold mb-4">Profile Details</h2>

          {/* Personal Info */}
          <div className="mb-4">
            <p><b>Name:</b> {profile.name}</p>
            <p><b>Email:</b> {profile.email}</p>
            <p><b>DOB:</b> {profile.dob}</p>
            <p><b>Contact:</b> {profile.contact}</p>
            <p><b>Address:</b> {profile.address}, {profile.city}, {profile.state}, {profile.country} - {profile.pin}</p>
            {profile.profile_photo && (
              <img
                src={`http://127.0.0.1:8000${profile.profile_photo}`}
                alt="Profile"
                className="w-32 h-32 object-cover mt-2 rounded"
              />
            )}
            {profile.resume && (
              <p className="mt-2">
                <a
                  href={`http://127.0.0.1:8000${profile.resume}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 underline"
                >
                  Download Resume
                </a>
              </p>
            )}
          </div>

          {/* Education */}
          <div className="mb-4">
            <h3 className="font-semibold">Education</h3>
            <ul className="list-disc pl-5">
              {profile.education.map((edu, idx) => (
                <li key={idx}>
                  {edu.degree}, {edu.institution} ({edu.year}) - {edu.grade}
                </li>
              ))}
            </ul>
          </div>

          {/* Experience */}
          <div className="mb-4">
            <h3 className="font-semibold">Experience</h3>
            <ul className="list-disc pl-5">
              {profile.experience.map((exp, idx) => (
                <li key={idx}>
                  {exp.designation} at {exp.company} ({exp.start_date} to {exp.end_date || "Present"})  
                  – Skills: {exp.skills}
                </li>
              ))}
            </ul>
          </div>

          {/* Skills */}
          <div className="mb-4">
            <h3 className="font-semibold">Skills</h3>
            <p>{profile.skills.map((s) => s.skill_name).join(", ")}</p>
          </div>

          {/* Languages */}
          <div className="mb-4">
            <h3 className="font-semibold">Languages</h3>
            <ul className="list-disc pl-5">
              {profile.languages.map((lang, idx) => (
                <li key={idx}>{lang.language} – {lang.proficiency}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;

