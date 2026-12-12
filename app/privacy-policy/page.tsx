import type { Metadata } from "next";

import PolicyLayout, { type PolicySection } from "../site/PolicyLayout";

export const metadata: Metadata = { title: "Privacy Policy" };

const sections: PolicySection[] = [
  {
    heading: "Introduction",
    paragraphs: [
      "#WeReallyDoMaths is run by Seymour Williams. This policy explains what personal information we collect when you use this website, enrol on a course or take part in lessons, how we use it, how long we keep it and the choices you have.",
      "Most of our students are under 18. Where a student is under 18, a parent or guardian enrols them and gives consent for the information below to be used.",
    ],
  },
  {
    heading: "Information We Collect",
    list: [
      "Student name, year group, school year, country and exam board",
      "Parent or guardian name and email address",
      "Course and option chosen, and enrolment and payment records",
      "Student work uploaded for marking, marks and written feedback",
      "Attendance at live lessons and drop-ins",
      "Emails and messages about the course",
    ],
    after: [
      "Card payments are handled by our payment provider. We never see or store full card details.",
    ],
  },
  {
    heading: "How We Use Information",
    list: [
      "To enrol students and give them access to course materials",
      "To run live group lessons and drop-ins",
      "To mark work and give feedback",
      "To contact parents, guardians and students about the course",
      "To take payments and keep accounting records",
      "To improve our courses",
    ],
    after: ["We never sell personal information or use it for advertising."],
  },
  {
    heading: "Platforms We Use",
    paragraphs: [
      "Course materials, uploads, marking and lesson links are shared through Google Classroom. Live lessons and drop-ins take place on Google Meet. Enrolment uses Google Forms, payments use our payment provider, and we may use Dr Frost Maths for practice. Course videos may be hosted on YouTube. Each of these services has its own privacy policy.",
    ],
  },
  {
    heading: "Live Lessons and Recordings",
    paragraphs: [
      "Live lessons and drop-ins are not recorded. If we ever plan to record a session, families will be told in advance and can choose not to take part in the recording.",
      "Students may keep their camera off. Students should join with their own name so the teacher knows who is present.",
    ],
  },
  {
    heading: "AI-Assisted Feedback",
    paragraphs: [
      "AI tools may help us analyse mathematical working and spot common misconceptions. They support, and never replace, the teacher's own marking and professional judgement.",
    ],
  },
  {
    heading: "How Long We Keep Information",
    paragraphs: [
      "Uploaded student work and feedback are kept until 12 months after the course ends, then deleted. Enrolment and payment records are kept for as long as the law requires for accounting purposes.",
    ],
  },
  {
    heading: "Your Rights",
    paragraphs: [
      "You can ask to see the information we hold about you or your child, ask us to correct it, or ask us to delete it where we no longer need it. Email us and we will respond within one month.",
    ],
  },
  {
    heading: "Security",
    paragraphs: [
      "Information is kept in password-protected accounts and only used by the teacher and anyone helping to run the course. No online system can be completely secure, but we take reasonable steps to protect your information.",
    ],
  },
  {
    heading: "Changes to This Policy",
    paragraphs: ["We may update this policy. The date at the top shows when it last changed."],
  },
];

export default function PrivacyPolicyPage() {
  return <PolicyLayout title="Privacy Policy" updated="December 2026" sections={sections} />;
}
