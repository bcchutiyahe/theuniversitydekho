import CoursePage from "@/components/CoursePage";

const BTechPage = () => (
  <CoursePage
    title="B.Tech & Engineering"
    intro="B.Tech and BE open doors to India's fastest-growing industries."
    sections={[
      {
        heading: "Branches",
        items: [
          "CSE", "IT", "Mechanical", "Civil", "Electrical", "ECE", "Aerospace", "Chemical",
          "Biotechnology Engineering", "Data Science", "AI & ML", "Cyber Security", "Robotics", "Industrial Engineering"
        ],
      },
      { heading: "Also Available", items: ["BArch", "BPharm"] },
    ]}
    universities={[
      {
        region: "Partner Universities",
        names: [
          "Sage University", "Vaishnav University", "Renaissance University", "Avantika University",
          "LNCT University", "Malwa Institute", "IPS Academy", "Medicaps University", "Softvision College",
          "Alliance University Bangalore", "GD Goenka Gurugram", "Graphic Era Dehradun", "Ganpat University Gujarat",
          "Karnavati University Gujarat", "SGT Gurugram", "IILM Greater Noida", "RV University Bangalore",
          "Bennett University", "SPSU Udaipur", "NIMS Jaipur"
        ],
      },
    ]}
  />
);

export default BTechPage;
