import React from "react";
import Picture from "../tuhin.png";

export const About = () => {
  return (
    <div className="container">
      <div className="row mt-5">
        <div className="col-md-8">
          <section className="aboutus">
            <h2 className="aboutus-title">Meet Your Smart Todo Assistant 🧠</h2>
            <p className="aboutus-text">
              This app helps you stay productive without overthinking. It's not just a list — it's a smart system that takes your quick task ideas and turns them into action-ready plans using AI.
            </p>

            <p className="aboutus-text">
              All you need to do is enter a short <strong>title</strong> (like “Workout plan”) and optionally a <strong>description</strong> (like “focus on cardio & stretching”). Our built-in LLaMA-powered AI will expand that into simple, practical steps you can act on immediately.
            </p>

            <h5 className="mt-4">🌟 Why You’ll Love It</h5>
            <ul className="aboutus-text">
              <li>Type a task idea, get back clear, actionable steps</li>
              <li>Save time thinking — focus on doing</li>
              <li>Works beautifully on phones, tablets, and desktops</li>
              <li>Dark mode for late-night productivity</li>
              <li>Secure login and full task control</li>
            </ul>

            <h5 className="mt-4">💡 Real-Life Use Case</h5>
            <p className="aboutus-text">
              You're planning your day. You enter:
              <br />
              <strong>Title:</strong> "Team meeting prep"
              <br />
              <strong>Description:</strong> "Discuss project milestones and blockers"
            </p>
            <p className="aboutus-text">
              Instantly, the app suggests clear next steps like:
              <em> “Review current progress,” “List open issues,” “Draft talking points.”</em><br />
              No more guesswork. Just instant clarity.
            </p>

            <p className="aboutus-text">
              Whether you're a student, a professional, or just someone trying to keep life organized — this app helps you go from idea → action in seconds.
            </p>

            <p>
              <a
                className="aboutus-more"
                href="hhttps://github.com/Tuhin-SnapD/Todos-List"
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
