import { EXPERIENCES } from "@/features/portfolio/data/experiences";

const content = `# Experience

${EXPERIENCES.map((item) =>
  item.positions
    .map((position) => {
      const skills = position.skills?.map((skill) => skill).join(", ") || "N/A";
      const period = position.employmentPeriod
        ? `${position.employmentPeriod.start} - ${position.employmentPeriod.end || "Present"}`
        : "N/A";
      return `## ${position.title} | ${item.companyName}\n\nDuration: ${period}\n\nSkills: ${skills}\n\n${position.description?.trim()}`;
    })
    .join("\n\n")
).join("\n\n")}
`;

export const dynamic = "force-static";

export async function GET() {
  return new Response(content, {
    headers: {
      "Content-Type": "text/markdown;charset=utf-8",
    },
  });
}
