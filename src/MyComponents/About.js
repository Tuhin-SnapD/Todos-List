import React from "react";
import Picture from "../tuhin.png";

export const About = () => {
  return (
    <div className="container">
      <div className="row mt-5">
        <div className="col-md-8">
          <section className="aboutus">
            <h2 className="aboutus-title">Meet FlowForge — Your AI Productivity Engine ⚡</h2>
            <p className="aboutus-text">
              FlowForge is more than a todo list — it’s an AI-first task structuring system that helps you go from vague intent to execution-ready plans in seconds.
            </p>

            <p className="aboutus-text">
              Just enter a quick <strong>title</strong> (like “Workout plan”) and optionally a <strong>description</strong> (like “focus on cardio & stretching”). Powered by LLaMA via Hugging Face, FlowForge expands your input into clean, multi-step task flows you can act on instantly.
            </p>

            <h5 className="mt-4">🌟 Why FlowForge Stands Out</h5>
            <ul className="aboutus-text">
              <li>Turns your task idea into structured, actionable steps using LLMs</li>
              <li>Integrated smart notifications for reminders and follow-through</li>
              <li>Cross-platform: works on web and mobile (React + React Native)</li>
              <li>Clean, responsive UI with dark mode for late-night productivity</li>
              <li>Secure auth with JWT, Google OAuth, and Email OTP</li>
            </ul>

            <h5 className="mt-4">💡 Real-Life Use Case</h5>
            <p className="aboutus-text">
              You’re prepping for a sync. You enter:
              <br />
              <strong>Title:</strong> "Team meeting prep"
              <br />
              <strong>Description:</strong> "Discuss project milestones and blockers"
            </p>
            <p className="aboutus-text">
              FlowForge instantly returns:
              <em> * Review project timeline and progress * Identify and document current milestones * Discuss and prioritize tasks * Identify blockers and assign owners * Set deadlines for resolving blockers * Establish clear action items and responsibilities * Prepare visual aids and supporting materials</em><br />
              No friction. Just clarity.
            </p>

            <p className="aboutus-text">
              Whether you're a builder, student, or anyone trying to stay organized, FlowForge turns fleeting thoughts into structured execution with real-time AI assistance.
            </p>

            <p>
              <a
                className="aboutus-more"
                href="https://github.com/Tuhin-SnapD/Todos-List"
                target="_blank"
                rel="noopener noreferrer"
              >
                🚀 Explore the Source Code on GitHub
              </a>
            </p>
          </section>
        </div>
        <div className="col-md-4 d-flex align-items-center justify-content-center">
          <div className="aboutus-banner">
            <img
              src={Picture}
              width="320"
              alt="Tuhin Chakrabarty"
              className="img-fluid rounded"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
