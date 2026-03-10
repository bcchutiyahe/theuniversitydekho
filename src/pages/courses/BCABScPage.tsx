import CoursePage from "@/components/CoursePage";

const BCABScPage = () => (
  <CoursePage
    title="BCA & BSc"
    intro="Explore modern BCA and BSc programs with industry-aligned specializations."
    sections={[
      { heading: "BCA Programs", items: ["BCA Plain", "Cloud Computing", "Data Science", "Cybersecurity", "AI & ML"] },
      { heading: "BSc Programs", items: ["Mathematics", "Physics", "Chemistry", "Biology", "Biotechnology", "Computer Science", "Environmental Science", "Agriculture", "Microbiology", "Nursing", "Forensic Science"] },
    ]}
    universities={[
      {
        region: "Partner Universities",
        names: ["Sage University", "Vaishnav University", "Renaissance University", "LNCT University", "Avantika University", "Malwa Institute", "IPS Academy", "Medicaps University", "Alliance University Bangalore", "RV University Bangalore", "Ganpat University Gujarat", "Karnavati University Gujarat", "NIMS Jaipur", "SGT Gurugram", "GD Goenka Gurugram", "Graphic Era Dehradun", "Bennett University", "SPSU Udaipur"],
      },
    ]}
  />
);

export default BCABScPage;
