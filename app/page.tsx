import Image from "next/image";
import type { Metadata } from "next";

import SiteShell from "./site/SiteShell";
import { block, courses, earlyBird, ialBundle, includes } from "./site/data";
import { ContactPanel, CourseCards, IncludesTable, LearningSteps, MaterialsGrid, ResultsStrip, TAGLINE } from "./site/parts";

export const metadata: Metadata = {
  title: "Short Online Maths Courses, KS3 to International A Level",
  description:
    "Six-week revision courses for Year 11 Higher and International A Level Pure 2, Pure 4 and Mechanics 1. Videos, practice and exam questions, live group lessons, drop-ins and marked papers.",
};

const steps = [
  { title: "Watch", description: "Tailored course videos teach each topic, walk through exam questions and share exam tips." },
  { title: "Practise", description: "Worksheets, past-paper booklets by topic and predicted papers, all with worked solutions." },
  { title: "Learn live", description: "A weekly live lesson with me on Google Meet, in a small group of up to eight students." },
  { title: "Drop in", description: "Bring any question to my weekly drop-in and we work through it together." },
  { title: "Get feedback", description: "Scan your exam papers and submit them in Google Classroom. I mark them and send them back with clear next steps." },
];

const questions = [
  {
    question: "Which course should I choose?",
    answer: "Choose the course for the exam you are sitting this summer. Year 11 Higher Revision covers Pearson Edexcel International GCSE 4MA1 Higher. IAL Pure Mathematics 2 covers WMA12, IAL Pure Mathematics 4 covers WMA14 and IAL Mechanics 1 covers WME01. If you are sitting two IAL units, taking both together costs less.",
  },
  {
    question: "What is the difference between self-study and the full course?",
    answer: "Self-study gives you the course videos, worksheets with answers and exam questions with worked solutions, to work through at your own pace. The full course adds a weekly live group lesson, a weekly drop-in and exam papers marked with written feedback.",
  },
  {
    question: "Can I upgrade from self-study to the full course?",
    answer: "Yes. While places remain in a group, you can upgrade at any time and pay only the difference.",
  },
  {
    question: "How are the live sessions delivered?",
    answer: "All group lessons and drop-ins are live on Google Meet. Times are shown in UAE time with the UK time beside them. Weekday groups suit students in the UAE, and UK students join the Saturday groups.",
  },
  {
    question: "How big are the groups?",
    answer: "Each group has up to eight students and is taught live by me, so everyone gets attention and can ask questions. A group runs once at least three students have enrolled.",
  },
  {
    question: "How does marking and feedback work?",
    answer: "Everything for your course is in your own Google Classroom: videos, worksheets, past-paper booklets and exam papers. Do the paper on paper, then scan or photograph your working and submit it there. I mark it and return it in Google Classroom with comments on where marks were lost and what to practise next.",
  },
  {
    question: "Do you offer courses for KS3 and Year 10?",
    answer: "Yes. Courses for KS3 and Year 10 will follow after the summer exams, with a full intake in September 2027. Register your interest through the enrolment form and we will send details first.",
  },
  {
    question: "Is there an early-bird price?",
    answer: "Yes. Full courses are cheaper when you enrol and pay by 28 February 2027: £129 / AED 630 for Year 11, £169 / AED 830 for one IAL unit and £299 / AED 1,465 for two IAL units.",
  },
  {
    question: "What are predicted papers?",
    answer: "Predicted papers are full practice papers I write for the coming exam, based on the specification and the patterns of recent papers. They are excellent final practice, but they are not the real exam and nobody can know its exact questions.",
  },
  {
    question: "How do I contact you?",
    answer: "Email me at admin@wereallydomaths.info with any question about the courses, times or prices. I reply personally, usually within one working day.",
  },
  {
    question: "What equipment will students need?",
    answer: "A reliable internet connection, a computer or suitable tablet, a Google account for Google Classroom, a mathematics notebook, writing materials and a scientific calculator suitable for their qualification.",
  },
];

export default function Home() {
  return (
    <SiteShell>
      <section className="wrdm-hero wrdm-container" aria-labelledby="hero-title">
        <div className="wrdm-hero-copy">
          <p className="wrdm-eyebrow">{block.name}</p>
          <h1 id="hero-title">Short Maths Courses That Get You Exam-Ready</h1>
          <p className="wrdm-launch-date"><strong>Six-week courses begin</strong><time dateTime="2027-03-29">29 March 2027</time>{earlyBird.active && <span>· Early-bird prices until {earlyBird.deadline}</span>}</p>
          <div className="wrdm-hero-intro">
            <div>
              <p className="wrdm-hero-tagline">{TAGLINE}</p>
              <p className="wrdm-hero-description"><strong>Maths is learned by doing. I show you how, then you practise until it’s yours.</strong> Focused revision for Year 11 Higher and International A Level Pure Mathematics 2, Pure Mathematics 4 and Mechanics 1. Every course includes tailored videos for each topic, exam question walkthroughs, exam tips and tricks, worksheets, interactive online practice, past-paper booklets by topic and predicted papers. Choose self-study, or the full course with live group lessons, drop-ins and marked papers.</p>
              <div className="wrdm-actions">
                <a href="/courses" className="wrdm-button wrdm-primary">See the Courses</a>
                <a href="/enrol" className="wrdm-button wrdm-secondary">Enrol Now</a>
              </div>
            </div>
            <aside className="wrdm-key-dates" aria-labelledby="key-dates-title">
              <h2 id="key-dates-title">Key Dates</h2>
              <p className="wrdm-dates-caption">Spring 2027</p>
              <div className="wrdm-date-notes">
                <article className="wrdm-date-note">
                  <time className="wrdm-note-date" dateTime="2027-03-29">29 March</time>
                  <p className="wrdm-note-label">Week 1</p><h3>Courses begin</h3>
                  <p className="wrdm-note-time">Monday · six weeks of revision</p>
                </article>
                <article className="wrdm-date-note">
                  <time className="wrdm-note-date" dateTime="2027-05-11">11 and 13 May</time>
                  <p className="wrdm-note-label">IAL exams</p><h3>Pure 2 and Mechanics 1</h3>
                  <p className="wrdm-note-time">Courses end the week before</p>
                </article>
                <article className="wrdm-date-note">
                  <time className="wrdm-note-date" dateTime="2027-05-14">14 May</time>
                  <div><h3>International GCSE Paper 1H</h3><p className="wrdm-note-time">Paper 2H on 27 May · IAL Pure 4 on 7 June</p></div>
                </article>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <LearningSteps />

      <ResultsStrip />

      <section id="materials" className="wrdm-section wrdm-container" aria-labelledby="materials-title">
        <div className="wrdm-intro-panel">
          <div className="wrdm-section-heading">
            <p className="wrdm-eyebrow">In Every Course</p>
            <h2 id="materials-title">Videos Made for Your Course, Not Generic Clips.</h2>
            <p className="wrdm-section-description">Each course comes with its own set of videos and resources, written for your exam board and released week by week in Google Classroom. Self-study and full-course students get all of it.</p>
          </div>
          <MaterialsGrid />
        </div>
      </section>

      <section id="courses" className="wrdm-section wrdm-container" aria-labelledby="courses-title">
        <div className="wrdm-section-heading">
          <p className="wrdm-eyebrow">Revision Courses · From {block.start}</p>
          <h2 id="courses-title">Four Courses. Six Focused Weeks.</h2>
        </div>
        <CourseCards />
      </section>

      <section id="how" className="wrdm-section wrdm-container" aria-labelledby="how-title">
        <div className="wrdm-section-heading">
          <p className="wrdm-eyebrow">How It Works</p>
          <h2 id="how-title">Everything You Need, Every Week.</h2>
        </div>
        <div className="wrdm-steps wrdm-steps-5">
          {steps.map((step, index) => (
            <div className="wrdm-step" key={step.title}>
              <span className="wrdm-step-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
        <p className="wrdm-assessment-note"><strong>Self-study</strong> includes steps 1 and 2. <strong>The full course</strong> includes all five.</p>
      </section>

      <section id="prices" className="wrdm-section wrdm-container" aria-labelledby="prices-title">
        <div className="wrdm-section-heading">
          <p className="wrdm-eyebrow">Prices</p>
          <h2 id="prices-title">Two Ways to Join.</h2>
          <p className="wrdm-section-description">One price covers the whole six-week course. Prices are shown in pounds and UAE dirhams. Self-study students can upgrade to the full course while places remain, paying only the difference.</p>
        </div>
        <IncludesTable includes={includes} courses={courses} bundle={ialBundle} />
      </section>

      <section id="teacher" className="wrdm-section wrdm-container" aria-labelledby="teacher-title">
        <div className="wrdm-teacher-panel">
          <div className="wrdm-portrait">
            <Image src="/founder.png" alt="Seymour Williams, founder of We Really Do Maths"
              width={1200} height={1400} sizes="(max-width: 639px) 280px, (max-width: 899px) 220px, 300px" />
          </div>
          <div className="wrdm-teacher-copy">
            <p className="wrdm-eyebrow">Meet Your Teacher</p>
            <h2 id="teacher-title">Seymour Williams</h2>
            <p className="wrdm-teacher-role">Founder of #WeReallyDoMaths</p>
            <p className="wrdm-teacher-bio">An experienced mathematics teacher with over ten years of teaching experience across the United Kingdom and Dubai, and two master’s degrees in Mathematics.</p>
            <p className="wrdm-teacher-bio">In my full-time school role, 96% of my most recent IGCSE class achieved Grade 9 in the November 2025 exams, and my International A Level students achieved strong results across the year group. Students I tutor privately usually go on to achieve 9s at GCSE and As at A Level.</p>
            <p className="wrdm-teacher-bio">My teaching combines clear modelling, purposeful practice and feedback that helps students understand where they went wrong and what to do next.</p>
          </div>
        </div>
      </section>

      <section id="faq" className="wrdm-section wrdm-container" aria-labelledby="faq-title">
        <div className="wrdm-faq-layout">
          <div className="wrdm-section-heading">
            <h2 id="faq-title">Frequently Asked Questions</h2>
          </div>
          <div className="wrdm-faq-list">
            {questions.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ContactPanel />

      <section id="register" className="wrdm-section wrdm-container" aria-labelledby="register-title">
        <div className="wrdm-register-panel">
          <p className="wrdm-eyebrow">Enrol</p>
          <h2 id="register-title">Choose Your Course and Get Started.</h2>
          <p>{block.groupSize}, so places are limited. Courses begin {block.start}.</p>
          <a href="/enrol" className="wrdm-button wrdm-primary">Enrol Now</a>
        </div>
      </section>
    </SiteShell>
  );
}
