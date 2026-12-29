import { appendFileSync } from 'node:fs';

const [candidate, head] = process.argv.slice(2);
const revision = /^[a-f0-9]{40}$/;

if (!revision.test(candidate ?? '') || !revision.test(head ?? '')) {
  console.error('Cannot confirm the deployment head. Expected candidate and current commit IDs.');
  process.exitCode = 1;
} else {
  const current = candidate === head;
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `current=${current}\n`);
  if (current) {
    console.log(`Revision ${candidate} is the current default-branch head.`);
  } else {
    console.log(`Superseded revision ${candidate}. The current default-branch head is ${head}. Deployment skipped.`);
    if (process.env.GITHUB_STEP_SUMMARY) {
      appendFileSync(process.env.GITHUB_STEP_SUMMARY, `Skipped deployment of superseded revision \`${candidate}\`. Current head: \`${head}\`.\n`);
    }
  }
}
