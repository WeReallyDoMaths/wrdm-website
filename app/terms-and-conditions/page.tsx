import type { Metadata } from "next";

import PolicyLayout, { type PolicySection } from "../site/PolicyLayout";

export const metadata: Metadata = { title: "Terms and Conditions" };

const sections: PolicySection[] = [
  {
    heading: "About These Terms",
    paragraphs: [
      "These terms apply to the short courses provided by #WeReallyDoMaths, run by Seymour Williams. By enrolling, the parent or guardian (or the student, if 18 or over) accepts these terms, together with our Privacy Policy and Refund & Cancellation Policy.",
    ],
  },
  {
    heading: "Our Courses",
    paragraphs: [
      "We run short online mathematics courses from KS3 to International A Level. Each course is offered in two options:",
    ],
    list: [
      "Self-study: course videos, exam question walkthroughs, exam tips, weekly worksheets, free past-paper booklets by topic and predicted papers.",
      "Full course: everything in self-study, plus a weekly live group lesson, a weekly live drop-in and marked exam papers with written feedback.",
    ],
    after: [
      "Course dates, times, prices and what is included are shown on each course page at the time of enrolment.",
    ],
  },
  {
    heading: "Live Lessons and Groups",
    list: [
      "Live lessons and drop-ins are taught live on Google Meet. Times are shown in UAE time with the UK time beside them.",
      "Groups have up to 8 students. A group runs once at least 3 students have enrolled. If a group does not reach 3, we will offer another group, a move to self-study with the difference refunded, or a full refund.",
      "If we have to cancel a session, we will rearrange it or refund that session.",
      "Students should join on time, use their own name, and be respectful to the teacher and other students.",
    ],
  },
  {
    heading: "Safeguarding",
    paragraphs: [
      "Lessons are always taught in groups. Course communication takes place through Google Classroom or by email, with parents or guardians able to see it on request. We do not use private one-to-one video calls with students under 18 unless a parent or guardian has agreed. Please tell us straight away about any concern.",
    ],
  },
  {
    heading: "Marking and Feedback",
    paragraphs: [
      "Course materials are shared through Google Classroom. Full-course students scan their exam papers and submit them in Google Classroom by the dates given. Papers are marked and returned there with written feedback, usually within five working days. Work handed in late may be marked if time allows.",
    ],
  },
  {
    heading: "Prices and Payment",
    list: [
      "Prices are per student for the whole course and are shown in pounds and UAE dirhams. You pay the price shown when you enrol.",
      "Early-bird prices apply only to full courses paid in full by the early-bird deadline shown on the website.",
      "Self-study students can upgrade to the full course while places remain by paying the difference between the two current prices.",
      "Access to course materials and Google Classroom starts once payment is received.",
    ],
  },
  {
    heading: "Predicted Papers",
    paragraphs: [
      "Predicted papers are practice papers written by us for the coming exam, based on the specification and recent papers. They are not the real exam, and nobody can know the actual questions in advance.",
    ],
  },
  {
    heading: "Results",
    paragraphs: [
      "We will do everything we can to help every student succeed, but exam grades cannot be guaranteed. Results depend on many things, including attendance, effort and independent practice. Results shown on our website come from our own classroom teaching and tutoring.",
    ],
  },
  {
    heading: "Use of Course Materials",
    paragraphs: [
      "Course videos, worksheets, predicted papers and other materials are for the enrolled student's own use. They must not be shared, copied, recorded or sold. Past exam questions remain the copyright of the exam board.",
    ],
  },
  {
    heading: "Changes",
    paragraphs: [
      "We may make reasonable changes to schedules or course content where necessary, and will tell families as early as possible. We may update these terms; the date at the top shows when they last changed.",
    ],
  },
];

export default function TermsAndConditionsPage() {
  return <PolicyLayout title="Terms & Conditions" updated="December 2026" sections={sections} />;
}
