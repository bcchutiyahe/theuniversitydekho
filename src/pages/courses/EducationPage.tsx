import CoursePage from "@/components/CoursePage";

const EducationPage = () => (
  <CoursePage
    title="Education"
    intro="Teaching and education programs for aspiring educators."
    sections={[
      { heading: "Programs", items: ["BEd", "BPEd", "BVoc", "MEd", "MPEd", "DElEd", "NTT"] },
    ]}
    universities={[
      { region: "Partner Universities", names: ["Sage University", "Vaishnav University", "Renaissance University", "LNCT University", "Avantika University", "Malwa Institute", "SGT University Gurugram", "NIMS Jaipur", "Ganpat University Gujarat"] },
    ]}
  />
);

export default EducationPage;
