import CoursePage from "@/components/CoursePage";

const BComPage = () => (
  <CoursePage
    title="BCom & Commerce"
    intro="Commerce programs with industry-relevant specializations at top universities."
    sections={[
      { heading: "Programs", items: ["BCom Plain", "BCom Hons", "BCom Computer Applications", "BFM", "BBM", "BCom LLB"] },
      { heading: "Specializations", items: ["Accounting & Taxation", "Banking & Finance", "Financial Markets", "E-Commerce", "Business Economics"] },
    ]}
    universities={[
      {
        region: "Partner Universities",
        names: ["Sage University", "Vaishnav University", "Renaissance University", "Chameli Devi Institute", "LNCT University", "Malwa Institute", "Avantika University", "Alliance University Bangalore", "Altius College", "Astral College", "Oxford College", "Arihant College", "IMI College", "Oriental College", "Graduate Business School", "Aurobindo College"],
      },
    ]}
  />
);

export default BComPage;
