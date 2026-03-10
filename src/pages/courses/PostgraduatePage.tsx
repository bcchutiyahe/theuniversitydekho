import CoursePage from "@/components/CoursePage";

const PostgraduatePage = () => (
  <CoursePage
    title="Postgraduate Programs"
    intro="Advanced degrees across management, science, arts, law, medical and education."
    sections={[
      { heading: "Management", items: ["MBA/PGDM (all specializations)", "MCom", "MSW"] },
      { heading: "Science & Technology", items: ["MSc Physics", "MSc Chemistry", "MSc Maths", "MSc Environmental Science", "MSc Biotechnology", "MSc Computer Science", "MTech (all branches)", "MCA"] },
      { heading: "Arts", items: ["MA English", "MA History", "MA Political Science", "MA Economics", "MA Sociology", "MA Psychology", "MA Sanskrit"] },
      { heading: "Professional", items: ["LLM", "MD", "MS", "MDS", "MPharm", "MPT", "MEd", "MPEd"] },
    ]}
    universities={[]}
  />
);

export default PostgraduatePage;
