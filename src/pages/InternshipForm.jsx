import { useState } from "react";

export default function InternshipForm() {
  const [form, setForm] = useState({
    studentName: "",
    studentEmail: "",
    startDate: "",
    endDate: "",
    campus: "On Campus",
    company: "",
    role: "",
    managerName: "",
    managerEmail: "",
    internshipNature: "Paid",
    category: "Industry",
    researchCenter: "",
    otherResearchCenter: "",
    stipend: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const submit = (e) => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <div className="max-w-5xl mx-auto p-8 bg-white rounded-xl shadow-lg">
      <h1 className="text-3xl font-bold mb-8 text-center">
        Internship Registration
      </h1>

      <form onSubmit={submit} className="space-y-6">

        {/* Student Details */}

        <div className="grid md:grid-cols-2 gap-5">
          <input
            type="text"
            name="studentName"
            placeholder="Student Name"
            value={form.studentName}
            onChange={handleChange}
            className="border rounded-lg p-3"
          />

          <input
            type="email"
            name="studentEmail"
            placeholder="Student Email"
            value={form.studentEmail}
            onChange={handleChange}
            className="border rounded-lg p-3"
          />
        </div>

        {/* Dates */}

        <div className="grid md:grid-cols-2 gap-5">
          <input
            type="date"
            name="startDate"
            value={form.startDate}
            onChange={handleChange}
            className="border rounded-lg p-3"
          />

          <input
            type="date"
            name="endDate"
            value={form.endDate}
            onChange={handleChange}
            className="border rounded-lg p-3"
          />
        </div>

        {/* Campus */}

        <select
          name="campus"
          value={form.campus}
          onChange={handleChange}
          className="border rounded-lg p-3 w-full"
        >
          <option>On Campus</option>
          <option>Off Campus</option>
        </select>

        {/* Company Details */}

        {form.campus === "Off Campus" && (
          <div className="grid md:grid-cols-2 gap-5">

            <input
              type="text"
              name="company"
              placeholder="Company Name"
              value={form.company}
              onChange={handleChange}
              className="border rounded-lg p-3"
            />

            <input
              type="text"
              name="role"
              placeholder="Role"
              value={form.role}
              onChange={handleChange}
              className="border rounded-lg p-3"
            />

            <input
              type="text"
              name="managerName"
              placeholder="Manager Name"
              value={form.managerName}
              onChange={handleChange}
              className="border rounded-lg p-3"
            />

            <input
              type="email"
              name="managerEmail"
              placeholder="Manager Email"
              value={form.managerEmail}
              onChange={handleChange}
              className="border rounded-lg p-3"
            />

          </div>
        )}

        {/* Paid / Unpaid */}

        <select
          name="internshipNature"
          value={form.internshipNature}
          onChange={handleChange}
          className="border rounded-lg p-3 w-full"
        >
          <option>Paid</option>
          <option>Unpaid</option>
        </select>

        {/* Stipend */}

        {form.internshipNature === "Paid" && (
          <input
            type="number"
            name="stipend"
            placeholder="Monthly Stipend"
            value={form.stipend}
            onChange={handleChange}
            className="border rounded-lg p-3 w-full"
          />
        )}

        {/* Category */}

        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          className="border rounded-lg p-3 w-full"
        >
          <option>Industry</option>
          <option>Research</option>
          <option>IIT/NIT/IIIT</option>
          <option>Others</option>
        </select>

        {/* Research Center */}

        {form.category === "Research" && (
          <select
            name="researchCenter"
            value={form.researchCenter}
            onChange={handleChange}
            className="border rounded-lg p-3 w-full"
          >
            <option value="">Select Research Centre</option>
            <option value="CCBBD">C-CBBD</option>
            <option value="ISFCR">ISFCR</option>
            <option value="CSDML">CSDML</option>
            <option value="CRI">CRI</option>
            <option value="Other">Other</option>
          </select>
        )}

        {/* Other Research Center */}

        {form.researchCenter === "Other" && (
          <input
            type="text"
            name="otherResearchCenter"
            placeholder="Enter Research Centre Name"
            value={form.otherResearchCenter}
            onChange={handleChange}
            className="border rounded-lg p-3 w-full"
          />
        )}

        {/* Submit */}

        <button
          type="submit"
          className="w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-lg font-semibold text-lg"
        >
          Submit
        </button>

      </form>
    </div>
  );
}