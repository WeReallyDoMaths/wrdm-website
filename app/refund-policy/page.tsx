import type { Metadata } from "next";

import PolicyLayout, { type PolicySection } from "../site/PolicyLayout";

export const metadata: Metadata = { title: "Refund and Cancellation Policy" };

const sections: PolicySection[] = [
  {
    heading: "How to Cancel",
    paragraphs: [
      "To cancel, the parent or guardian (or the student, if 18 or over) should email us. The date we receive your email is the date of cancellation.",
    ],
  },
  {
    heading: "Full Course",
    list: [
      "Cancel before the course start date: full refund.",
      "Cancel during the first week of the course: 50% refund.",
      "Cancel after the first week: no refund, but the student keeps access to all course materials until the end of the course.",
    ],
  },
  {
    heading: "Self-Study",
    list: [
      "Cancel before the course start date: full refund.",
      "Once the course has started and materials have been released, self-study is not refundable, because the digital materials have already been provided.",
    ],
  },
  {
    heading: "Early-Bird Prices and Upgrades",
    paragraphs: [
      "The same rules apply to early-bird prices. Refunds are based on the amount you paid. If you upgraded from self-study, the upgrade payment is refunded under the full-course rules.",
    ],
  },
  {
    heading: "If We Cancel",
    paragraphs: [
      "If a group does not reach the minimum of 3 students, we will offer another group, a move to self-study with the difference refunded, or a full refund. If we cancel a live session, we will rearrange it or refund that session.",
    ],
  },
  {
    heading: "Missed Sessions",
    paragraphs: [
      "Sessions missed by the student are not refunded. Students can bring questions from a missed lesson to the weekly drop-in and use the course videos to catch up.",
    ],
  },
  {
    heading: "Exceptional Circumstances",
    paragraphs: [
      "If something serious happens, such as illness, please contact us. We will look at each case fairly.",
    ],
  },
  {
    heading: "How Refunds Are Paid",
    paragraphs: [
      "Refunds are paid to the original payment method within 14 days of cancellation. This policy does not affect your legal rights.",
    ],
  },
];

export default function RefundPolicyPage() {
  return <PolicyLayout title="Refund & Cancellation Policy" updated="December 2026" sections={sections} />;
}
