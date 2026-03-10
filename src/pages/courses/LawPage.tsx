import CoursePage from "@/components/CoursePage";

const LawPage = () => (
  <CoursePage
    title="Law"
    intro="Integrated and standalone law programs at top universities across India."
    sections={[
      { heading: "Integrated 5-Year Programs", items: ["BA LLB", "BBA LLB", "BCom LLB"] },
      { heading: "Standalone", items: ["LLB (3-year)"] },
      { heading: "Postgraduate", items: ["LLM"] },
    ]}
    universities={[
      {
        region: "Key Partners",
        names: [
          "Avantika University Ujjain — BA LLB, BBA LLB, BCom LLB",
          "Alliance University Bangalore — BA LLB, BBA LLB, LLB, LLM",
          "Vaishnav University — BA LLB, BBA LLB, BCom LLB, LLB, LLM",
          "Renaissance University — LLB, LLM",
          "Renaissance College DAVV — BA LLB, BBA LLB, BCom LLB, LLB",
          "Sage University — BA LLB, BBA LLB, LLB, LLM",
        ],
      },
      { region: "Other Partners", names: ["LNCT University", "Oxford College", "ISBA College", "IMI College", "Chameli Devi Institute", "Graduate Business School", "Bennett University"] },
    ]}
  />
);

export default LawPage;
