
import { useRef } from "react";
import "./ResumeButton.css";

export default function ResumeButton() {
  const dialogRef = useRef(null);
  const resumeUrl = "/Samiya-Fatima-Resume-Portfolio.pdf";

  return (
    <>
      <button
        className="resume-btn"
        onClick={() => dialogRef.current.showModal()}
      >
        Resume
      </button>

      <dialog
        ref={dialogRef}
        className="resume-modal"
        aria-labelledby="resume-title"
      >
        <div className="resume-header">
          <h2 id="resume-title">My Resume</h2>

          <button
            className="resume-close"
            aria-label="Close resume"
            onClick={() => dialogRef.current.close()}
          >
            ×
          </button>
        </div>

        <iframe
          src={resumeUrl}
          title="Samiya Fatima Resume"
          className="resume-preview"
        />

        <div className="resume-actions">
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="resume-btn"
          >
            Open PDF
          </a>

          <a
            href={resumeUrl}
            download="Samiya-Fatima-Resume-Portfolio.pdf"
            className="resume-btn"
          >
            ↓ Download Resume
          </a>
        </div>
      </dialog>
    </>
  );
}
