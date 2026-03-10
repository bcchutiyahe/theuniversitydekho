import CoursePage from "@/components/CoursePage";

const BAPage = () => (
  <CoursePage
    title="BA & Humanities"
    intro="Arts, humanities, journalism and social science programs at leading universities."
    sections={[
      { heading: "BA Subjects", items: ["English", "History", "Political Science", "Economics", "Sociology", "Psychology", "Philosophy", "Geography", "Sanskrit", "Hindi", "Journalism", "Public Administration"] },
      { heading: "Also Available", items: ["BJMC", "BVC", "BFA"] },
    ]}
    universities={[
      {
        region: "Partner Universities",
        names: ["Sage University", "Vaishnav University", "Renaissance University", "LNCT University", "Avantika University", "Malwa Institute", "IPS Academy", "Medicaps University", "Oriental College", "Alliance University Bangalore", "GD Goenka Gurugram", "Ganpat University Gujarat", "NIMS Jaipur", "SGT Gurugram", "Bennett University"],
      },
    ]}
  />
);

export default BAPage;
