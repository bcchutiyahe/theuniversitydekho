import CoursePage from "@/components/CoursePage";

const DesignPage = () => (
  <CoursePage
    title="Design & Creative"
    intro="Creative arts, design, animation, film and media programs."
    sections={[
      { heading: "Programs", items: ["BDes", "BFA", "BVC", "BJMC", "Graphic Design", "Fashion Design", "Interior Design", "Animation & VFX", "Film & Media"] },
    ]}
    universities={[
      { region: "Partner Universities", names: ["Sage University", "Renaissance University", "Vaishnav University", "Alliance University Bangalore", "GD Goenka Gurugram", "Avantika University", "Bennett University", "LNCT University"] },
    ]}
  />
);

export default DesignPage;
