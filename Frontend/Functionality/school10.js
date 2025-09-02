function showDetails(career) {
  const details = document.getElementById("details");
  let content = "";

  if (career === "science") {
    content = `
      <h3>Science Stream</h3>
      <p>Best for students interested in Engineering, Medicine, Research, and Technology.</p>
      <ul>
        <li>Subjects: Physics, Chemistry, Math, Biology, Computer Science</li>
        <li>Careers: Doctor, Engineer, Scientist, IT Professional</li>
        <li>Future: Opens doors for Class 12 Science and higher studies</li>
      </ul>`;
  } else if (career === "commerce") {
    content = `
      <h3>Commerce Stream</h3>
      <p>Ideal for students interested in Business, Finance, and Management.</p>
      <ul>
        <li>Subjects: Economics, Accountancy, Business Studies, Math</li>
        <li>Careers: Chartered Accountant, Banker, Business Analyst</li>
        <li>Future: Leads to B.Com, BBA, MBA, CA, CS</li>
      </ul>`;
  } else if (career === "arts") {
    content = `
      <h3>Arts / Humanities</h3>
      <p>Best for creative students with interest in Literature, History, or Social Sciences.</p>
      <ul>
        <li>Subjects: History, Geography, Political Science, Psychology, Languages</li>
        <li>Careers: Teacher, Journalist, Writer, Psychologist, Lawyer</li>
        <li>Future: Leads to BA, MA, Law, Civil Services</li>
      </ul>`;
  } else if (career === "vocational") {
    content = `
      <h3>Vocational Courses</h3>
      <p>Practical courses for students who want job-ready skills after Class 10.</p>
      <ul>
        <li>Options: Electrician, Mechanic, Hospitality, Fashion Designing</li>
        <li>Careers: Technician, Designer, Hospitality Manager</li>
        <li>Future: Quick employment or further diploma courses</li>
      </ul>`;
  } else if (career === "it") {
    content = `
      <h3>IT & Computer Courses</h3>
      <p>Great for students interested in computers and technology.</p>
      <ul>
        <li>Courses: Web Design, Programming, Data Entry, Animation</li>
        <li>Careers: Software Developer, IT Technician, Graphic Designer</li>
        <li>Future: Leads to BCA, MCA, or IT-related diplomas</li>
      </ul>`;
  }

  details.innerHTML = content;
  details.scrollIntoView({ behavior: "smooth" });
}
