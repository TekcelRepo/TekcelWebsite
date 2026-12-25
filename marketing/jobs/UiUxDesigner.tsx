import { ApplyDialog } from "../forms/ApplyDialog";
import { pageMetadata } from "../seo";
import { type JobDescription, JobPage } from "./JobPage";

export const metadata = pageMetadata({ title: "UI / UX Designer - Tekcel", description: "UI/UX Designer opening at Tekcel Consulting. See the role and apply online.", path: "/ui-ux-designer/" });

// The old site has only "Lorem ipsum" filler here; the real text must come from the company.
const job: JobDescription = {
  title: "UI / UX Designer",
  facts: [["Experience", "8+ Years"], ["Education", "Minimum of Bachelor’s Degree"], ["Job Type", "Full-Time"], ["Positions", "Multiple Openings"], ["Location", "Remote (U.S.-based)"]],
  sections: [
    { title: "Job Summary:", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat." },
    {
      title: "Key Responsibilities:",
      lines: [
        "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
        "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
        "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
        "Totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.",
        "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.",
        "Sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.",
        "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.",
      ],
    },
    {
      title: "Required Qualifications:",
      lines: [
        "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam.",
        "Nisi ut aliquid ex ea commodi consequatur? Quis autem vel eum iure reprehenderit.",
        "Qui in ea voluptate velit esse quam nihil molestiae consequatur.",
        "Vel illum qui dolorem eum fugiat quo voluptas nulla pariatur?",
      ],
    },
    {
      title: "Preferred Skills:",
      lines: [
        "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque.",
        "Corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.",
        "Similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga.",
        "Et harum quidem rerum facilis est et expedita distinctio.",
      ],
    },
    {
      title: "Benefits:",
      lines: [
        "Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus.",
        "Omnis voluptas assumenda est, omnis dolor repellendus.",
        "Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet.",
        "Ut et voluptates repudiandae sint et molestiae non recusandae.",
      ],
    },
  ],
};

export default function UiUxDesignerPage() {
  return <JobPage job={job}><ApplyDialog /></JobPage>;
}
