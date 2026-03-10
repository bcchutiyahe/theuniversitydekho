import CoursePage from "@/components/CoursePage";

const MedicalPage = () => (
  <CoursePage
    title="Medical & Health Sciences"
    intro="Comprehensive medical, dental, pharmacy and allied health programs."
    sections={[
      { heading: "UG Programs", items: ["MBBS", "BDS", "BAMS", "BHMS", "BNYS", "BPharm", "BPT", "BSc Nursing", "BMLT"] },
      { heading: "PG Programs", items: ["MD", "MS", "MDS", "MPharm", "MPT"] },
      { heading: "Allied Health", items: ["BSc Radiology", "BSc Optometry", "BSc Cardiac Technology", "BSc Dialysis Technology"] },
    ]}
    universities={[
      {
        region: "Partner Universities",
        names: ["SGT University Gurugram", "NIMS Jaipur", "Ganpat University Gujarat", "Alliance University Bangalore", "Vaishnav University", "Sage University", "Avantika University", "Renaissance University", "RV University Bangalore"],
      },
    ]}
  />
);

export default MedicalPage;
