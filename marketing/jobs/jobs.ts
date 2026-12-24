export type Job = { title: string; href: string; category: "it" | "healthcare"; location: string; remote: boolean; type: string };

/** Open positions shown on /careers/ and /healthcare-jobs/. The old site had none published. */
export const jobs: Job[] = [];
