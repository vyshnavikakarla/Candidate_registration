import React, { useState } from "react";

const RegistrationForm = () => {
  const [personalInfo, setPersonalInfo] = useState({
    name: "",
    dob: "",
    gender: "",
    contact: "",
    email: "",
    address: "",
    city: "",
    state: "",
    country: "",
    pin: "",
    profilePhoto: null,
    resume: null,
  });

  const [educations, setEducations] = useState([
    { degree: "", institution: "", year: "", grade: "" },
  ]);
  const [experiences, setExperiences] = useState([
    { company: "", designation: "", start_date: "", end_date: "", skills: "" },
  ]);
  const [skills, setSkills] = useState([""]);
  const [languages, setLanguages] = useState([
    { language: "", proficiency: "" },
  ]);

  // Handle submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    // Personal info
    Object.entries(personalInfo).forEach(([key, value]) => {
      if (value !== null && value !== "") {
        if (key === "profilePhoto") {
          formData.append("profile_photo", value);
        } else if (key === "resume") {
          formData.append("resume", value);
        } else {
          formData.append(key, value);
        }
      }
    });

    // Nested data
    formData.append("educations", JSON.stringify(educations));
    formData.append("experiences", JSON.stringify(experiences));
    formData.append(
      "skills",
      JSON.stringify(
        skills.filter((s) => s.trim() !== "").map((s) => ({ skill_name: s }))
      )
    );
    formData.append("languages", JSON.stringify(languages));
    
    try {
      const res = await fetch("http://127.0.0.1:8000/api/register/", {
        method: "POST",
        body: formData,
      });

      const content = await res.text();
      let data;
      try {
        data = JSON.parse(content);
      } catch {
        data = { detail: content };
      }

      if (!res.ok) {
        throw new Error(data.detail || JSON.stringify(data));
      }

      if (data.success) {
        alert(`✅ Registered! Membership ID: ${data.membership_id}`);
        resetForm();
      } else {
        alert(`❌ ${data.message}`);
      }
    } catch (err) {
      console.error("Submit error:", err);
      alert(`❌ ${err.message}`);
    }
  };

  const resetForm = () => {
    setPersonalInfo({
      name: "",
      dob: "",
      gender: "",
      contact: "",
      email: "",
      address: "",
      city: "",
      state: "",
      country: "",
      pin: "",
      profilePhoto: null,
      resume: null,
    });
    setEducations([{ degree: "", institution: "", year: "", grade: "" }]);
    setExperiences([
      { company: "", designation: "", start_date: "", end_date: "", skills: "" },
    ]);
    setSkills([""]);
    setLanguages([{ language: "", proficiency: "" }]);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-4xl mx-auto p-6 space-y-6 bg-white rounded shadow"
    >
      <h1 className="text-3xl font-bold mb-6">Candidate Registration</h1>

      {/* Personal Info */}
      <section>
        <h2 className="text-xl font-semibold mb-2">Personal Info</h2>
        <div className="grid grid-cols-2 gap-4">
          {[
            "name",
            "dob",
            "gender",
            "contact",
            "email",
            "address",
            "city",
            "state",
            "country",
            "pin",
          ].map((field) => (
            <input
              key={field}
              type={field === "dob" ? "date" : "text"}
              placeholder={field.toUpperCase()}
              value={personalInfo[field]}
              onChange={(e) =>
                setPersonalInfo({ ...personalInfo, [field]: e.target.value })
              }
              required
              className="border p-2 rounded"
            />
          ))}

          <label className="col-span-2 flex flex-col border p-2 rounded bg-gray-100">
            Profile Photo
            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setPersonalInfo({ ...personalInfo, profilePhoto: e.target.files[0] })
              }
            />
          </label>

          <label className="col-span-2 flex flex-col border p-2 rounded bg-gray-100">
            Resume
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) =>
                setPersonalInfo({ ...personalInfo, resume: e.target.files[0] })
              }
            />
          </label>
        </div>
      </section>

      {/* Education */}
      <section>
        <h2 className="text-xl font-semibold mb-2">Education</h2>
        {educations.map((edu, i) => (
          <div key={i} className="grid grid-cols-4 gap-4 mb-3">
            {["degree", "institution", "year", "grade"].map((f) => (
              <input
                key={f}
                type="text"
                placeholder={f}
                value={edu[f]}
                onChange={(e) => {
                  const list = [...educations];
                  list[i][f] = e.target.value;
                  setEducations(list);
                }}
                className="border p-2 rounded"
              />
            ))}
            {educations.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setEducations(educations.filter((_, idx) => idx !== i))
                }
                className="bg-red-500 text-white px-2 rounded"
              >
                Remove
              </button>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={() =>
            setEducations([
              ...educations,
              { degree: "", institution: "", year: "", grade: "" },
            ])
          }
          className="bg-green-500 text-white px-3 py-1 rounded"
        >
          + Add Education
        </button>
      </section>

      {/* Experience */}
      <section>
        <h2 className="text-xl font-semibold mb-2">Experience</h2>
        {experiences.map((exp, i) => (
          <div key={i} className="grid grid-cols-5 gap-4 mb-3">
            {["company", "designation", "start_date", "end_date", "skills"].map(
              (f) => (
                <input
                  key={f}
                  type={f.includes("date") ? "date" : "text"}
                  placeholder={f}
                  value={exp[f]}
                  onChange={(e) => {
                    const list = [...experiences];
                    list[i][f] = e.target.value;
                    setExperiences(list);
                  }}
                  className="border p-2 rounded"
                />
              )
            )}
            {experiences.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setExperiences(experiences.filter((_, idx) => idx !== i))
                }
                className="bg-red-500 text-white px-2 rounded"
              >
                Remove
              </button>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={() =>
            setExperiences([
              ...experiences,
              {
                company: "",
                designation: "",
                start_date: "",
                end_date: "",
                skills: "",
              },
            ])
          }
          className="bg-green-500 text-white px-3 py-1 rounded"
        >
          + Add Experience
        </button>
      </section>

      {/* Skills */}
      <section>
        <h2 className="text-xl font-semibold mb-2">Skills</h2>
        {skills.map((s, i) => (
          <div key={i} className="flex items-center space-x-2 mb-2">
            <input
              type="text"
              placeholder="Skill"
              value={s}
              onChange={(e) => {
                const list = [...skills];
                list[i] = e.target.value;
                setSkills(list);
              }}
              className="border p-2 rounded flex-grow"
            />
            {skills.length > 1 && (
              <button
                type="button"
                onClick={() => setSkills(skills.filter((_, idx) => idx !== i))}
                className="bg-red-500 text-white px-2 rounded"
              >
                Remove
              </button>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={() => setSkills([...skills, ""])}
          className="bg-green-500 text-white px-3 py-1 rounded"
        >
          + Add Skill
        </button>
      </section>

      {/* Languages */}
      <section>
        <h2 className="text-xl font-semibold mb-2">Languages</h2>
        {languages.map((lang, i) => (
          <div key={i} className="grid grid-cols-2 gap-4 mb-3">
            <input
              type="text"
              placeholder="Language"
              value={lang.language}
              onChange={(e) => {
                const list = [...languages];
                list[i].language = e.target.value;
                setLanguages(list);
              }}
              className="border p-2 rounded"
            />
            <select
              value={lang.proficiency}
              onChange={(e) => {
                const list = [...languages];
                list[i].proficiency = e.target.value;
                setLanguages(list);
              }}
              className="border p-2 rounded"
            >
              <option value="">Select proficiency</option>
              <option value="Basic">Basic</option>
              <option value="Conversational">Conversational</option>
              <option value="Fluent">Fluent</option>
              <option value="Native">Native</option>
            </select>
            {languages.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLanguages(languages.filter((_, idx) => idx !== i))
                }
                className="bg-red-500 text-white px-2 rounded"
              >
                Remove
              </button>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={() =>
            setLanguages([...languages, { language: "", proficiency: "" }])
          }
          className="bg-green-500 text-white px-3 py-1 rounded"
        >
          + Add Language
        </button>
      </section>

      <button
        type="submit"
        className="w-full py-3 bg-blue-600 text-white rounded font-semibold text-lg hover:bg-blue-700 transition"
      >
        Register
      </button>
    </form>
  );
};

export default RegistrationForm;

