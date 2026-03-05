import { useState } from "react";

const questions = [
  {
    id: 1,
    question: "What does the Project Base Point represent in Revit?",
    options: [
      "A real-world GPS coordinate on your site",
      "The internal origin point of your Revit model (0,0,0)",
      "The center of the building footprint",
      "The location of the nearest benchmark"
    ],
    answer: 1,
    explanation: "The Project Base Point is the internal origin of your Revit model — it's the reference point Revit uses for all internal measurements and placement within the project."
  },
  {
    id: 2,
    question: "Which symbol represents the Survey Point in a Revit Site plan view?",
    options: [
      "A circle with an X inside",
      "A square with a cross",
      "A triangle with lines underneath",
      "A diamond shape"
    ],
    answer: 2,
    explanation: "The Survey Point is shown as a triangle with lines — it looks distinctly different from the Project Base Point (circle with X), so you can tell them apart at a glance."
  },
  {
    id: 3,
    question: "What information do you enter into the Survey Point?",
    options: [
      "The building height and floor-to-floor dimensions",
      "The Northing, Easting, and Elevation from the surveyor's report",
      "The angle between Project North and True North",
      "The grid coordinates of column A1"
    ],
    answer: 1,
    explanation: "The Survey Point is linked to real-world geographic coordinates. You enter the Northing (N), Easting (E), and Elevation values provided by your civil or survey team."
  },
  {
    id: 4,
    question: "What is True North in Revit?",
    options: [
      "The north direction as shown on your floor plan sheet",
      "Always pointing straight up on screen",
      "The actual geographic north direction used for sun studies and site plans",
      "The direction your building entrance faces"
    ],
    answer: 2,
    explanation: "True North represents actual geographic north. It's critical for accurate sun studies, shadow analysis, and coordination with civil/site drawings that reference real-world orientation."
  },
  {
    id: 5,
    question: "Why do we use Project North instead of True North for floor plan views?",
    options: [
      "It is more accurate than True North",
      "It makes the floor plan look straight and easy to draft on a sheet",
      "Revit cannot display True North in plan views",
      "Project North matches GPS coordinates"
    ],
    answer: 1,
    explanation: "Project North is a rotated direction that makes your floor plan appear straight on the drawing sheet — much easier to work with. True North is reserved for site plans and sun/shadow studies."
  },
  {
    id: 6,
    question: "Where do you find the Rotate True North tool in Revit?",
    options: [
      "View tab → Graphics",
      "Insert tab → Import",
      "Manage tab → Position → Rotate True North",
      "Architecture tab → Work Plane"
    ],
    answer: 2,
    explanation: "The Rotate True North tool is found under Manage tab → Position → Rotate True North. Never rotate the model geometry itself — always use this dedicated tool to keep your model intact."
  },
  {
    id: 7,
    question: "What does 'Publishing Coordinates' do in Revit?",
    options: [
      "Exports the model to AutoCAD format",
      "Writes the shared coordinate system into a linked Revit model",
      "Uploads coordinates to a cloud server",
      "Prints the coordinate report as a PDF"
    ],
    answer: 1,
    explanation: "Publish Coordinates (Manage tab → Coordinates) writes your shared coordinate system into a linked model file, so all disciplines (Arch, Structural, MEP) share the same real-world reference."
  },
  {
    id: 8,
    question: "What is the 'paperclip' icon on a coordinate point used for?",
    options: [
      "Attaching a note or comment to the point",
      "Clipping or unclipping the point to lock/unlock its position relative to the model",
      "Saving the point location to a file",
      "Hiding the point from all views"
    ],
    answer: 1,
    explanation: "The paperclip icon clips the point to the model. When clipped, moving the model also moves the point. Unclip it first to reposition it independently, then re-clip to lock it back in place."
  },
  {
    id: 9,
    question: "Which view is best to use when setting up coordinate points in Revit?",
    options: [
      "A section view",
      "A 3D perspective view",
      "A reflected ceiling plan",
      "A Site plan view"
    ],
    answer: 3,
    explanation: "The Site plan view is the best place to set up coordinates because both the Project Base Point and Survey Point are clearly visible and easy to select and position in this view."
  },
  {
    id: 10,
    question: "Who should publish coordinates to linked models on a project?",
    options: [
      "Every team member on the project",
      "Only the MEP engineer",
      "The lead architect or BIM coordinator — once, at project start",
      "The contractor during construction"
    ],
    answer: 2,
    explanation: "Only the lead architect or BIM coordinator should publish coordinates, and it should be done once at the beginning of the project. Re-publishing later requires notifying all discipline teams to avoid confusion."
  }
];

export default function RevitQuiz() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [answers, setAnswers] = useState([]);

  const q = questions[current];
  const isCorrect = selected === q.answer;

  function handleSelect(idx) {
    if (!confirmed) setSelected(idx);
  }

  function handleConfirm() {
    if (selected === null) return;
    setConfirmed(true);
    const correct = selected === q.answer;
    setAnswers(prev => [...prev, { questionId: q.id, selected, correct }]);
    if (correct) setScore(s => s + 1);
  }

  function handleNext() {
    if (current + 1 >= questions.length) {
      setFinished(true);
    } else {
      setCurrent(c => c + 1);
      setSelected(null);
      setConfirmed(false);
    }
  }

  function handleRestart() {
    setCurrent(0);
    setSelected(null);
    setConfirmed(false);
    setScore(0);
    setFinished(false);
    setAnswers([]);
  }

  const pct = Math.round((score / questions.length) * 100);

  const grade =
    pct === 100 ? { label: "Perfect Score!", emoji: "🏆", color: "#FFD700" } :
    pct >= 80   ? { label: "Excellent!", emoji: "🌟", color: "#4CAF50" } :
    pct >= 60   ? { label: "Good Job!", emoji: "👍", color: "#2196F3" } :
    pct >= 40   ? { label: "Keep Practicing", emoji: "📚", color: "#FF9800" } :
                  { label: "Review the Guide", emoji: "🔄", color: "#F44336" };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0a0e27 0%, #1a1f4e 50%, #0d1b3e 100%)",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "32px 16px",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Background grid lines */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 0,
        backgroundImage: "linear-gradient(rgba(65,105,225,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(65,105,225,0.07) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
        pointerEvents: "none"
      }}/>

      {/* Glowing orb top-right */}
      <div style={{
        position: "fixed", top: "-80px", right: "-80px", width: "320px", height: "320px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(65,105,225,0.25) 0%, transparent 70%)",
        pointerEvents: "none", zIndex: 0
      }}/>
      <div style={{
        position: "fixed", bottom: "-60px", left: "-60px", width: "240px", height: "240px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(237,125,49,0.15) 0%, transparent 70%)",
        pointerEvents: "none", zIndex: 0
      }}/>

      {/* Header */}
      <div style={{ position: "relative", zIndex: 1, textAlign: "center", marginBottom: "32px", maxWidth: "680px", width: "100%" }}>
        <div style={{
          display: "inline-block",
          background: "rgba(65,105,225,0.15)",
          border: "1px solid rgba(65,105,225,0.4)",
          borderRadius: "4px",
          padding: "4px 16px",
          marginBottom: "12px"
        }}>
          <span style={{ color: "#ED7D31", fontSize: "11px", letterSpacing: "4px", fontFamily: "monospace", fontWeight: "bold" }}>KNOWLEDGE TEST</span>
        </div>
        <h1 style={{
          color: "#fff", fontSize: "clamp(26px, 4vw, 38px)", margin: "0 0 8px",
          fontWeight: "bold", letterSpacing: "-0.5px",
          textShadow: "0 0 40px rgba(65,105,225,0.6)"
        }}>
          Revit Coordinates Quiz
        </h1>
        <p style={{ color: "rgba(180,200,255,0.7)", fontSize: "15px", margin: 0, fontStyle: "italic" }}>
          10 questions to test your understanding
        </p>
      </div>

      {/* Progress bar */}
      {!finished && (
        <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: "680px", marginBottom: "24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
            <span style={{ color: "rgba(180,200,255,0.6)", fontSize: "12px", fontFamily: "monospace" }}>
              QUESTION {current + 1} / {questions.length}
            </span>
            <span style={{ color: "rgba(180,200,255,0.6)", fontSize: "12px", fontFamily: "monospace" }}>
              SCORE: {score}
            </span>
          </div>
          <div style={{
            height: "4px", background: "rgba(255,255,255,0.1)",
            borderRadius: "2px", overflow: "hidden"
          }}>
            <div style={{
              height: "100%",
              width: `${((current + (confirmed ? 1 : 0)) / questions.length) * 100}%`,
              background: "linear-gradient(90deg, #4169e1, #ED7D31)",
              borderRadius: "2px",
              transition: "width 0.4s ease"
            }}/>
          </div>
        </div>
      )}

      {/* Card */}
      {!finished ? (
        <div style={{
          position: "relative", zIndex: 1, width: "100%", maxWidth: "680px",
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(65,105,225,0.3)",
          borderRadius: "16px",
          backdropFilter: "blur(12px)",
          overflow: "hidden"
        }}>
          {/* Question header */}
          <div style={{
            background: "linear-gradient(135deg, rgba(31,78,121,0.8), rgba(65,105,225,0.3))",
            padding: "28px 32px",
            borderBottom: "1px solid rgba(65,105,225,0.2)"
          }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              background: "rgba(237,125,49,0.2)", border: "1px solid rgba(237,125,49,0.5)",
              borderRadius: "4px", padding: "3px 12px", marginBottom: "14px"
            }}>
              <span style={{ color: "#ED7D31", fontSize: "12px", fontFamily: "monospace", fontWeight: "bold" }}>
                Q{current + 1}
              </span>
            </div>
            <p style={{
              color: "#fff", fontSize: "clamp(15px, 2.5vw, 18px)",
              margin: 0, lineHeight: "1.6", fontWeight: "500"
            }}>
              {q.question}
            </p>
          </div>

          {/* Options */}
          <div style={{ padding: "24px 32px", display: "flex", flexDirection: "column", gap: "12px" }}>
            {q.options.map((opt, idx) => {
              let bg = "rgba(255,255,255,0.05)";
              let border = "1px solid rgba(255,255,255,0.1)";
              let color = "rgba(200,220,255,0.9)";
              let labelBg = "rgba(255,255,255,0.1)";
              let labelColor = "rgba(180,200,255,0.7)";

              if (confirmed) {
                if (idx === q.answer) {
                  bg = "rgba(76,175,80,0.15)";
                  border = "1px solid rgba(76,175,80,0.6)";
                  color = "#81C784";
                  labelBg = "rgba(76,175,80,0.3)";
                  labelColor = "#81C784";
                } else if (idx === selected && idx !== q.answer) {
                  bg = "rgba(244,67,54,0.15)";
                  border = "1px solid rgba(244,67,54,0.5)";
                  color = "#EF9A9A";
                  labelBg = "rgba(244,67,54,0.3)";
                  labelColor = "#EF9A9A";
                }
              } else if (selected === idx) {
                bg = "rgba(65,105,225,0.2)";
                border = "1px solid rgba(65,105,225,0.7)";
                color = "#fff";
                labelBg = "rgba(65,105,225,0.5)";
                labelColor = "#fff";
              }

              return (
                <div
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  style={{
                    display: "flex", alignItems: "flex-start", gap: "14px",
                    background: bg, border, borderRadius: "10px",
                    padding: "14px 18px", cursor: confirmed ? "default" : "pointer",
                    transition: "all 0.2s ease",
                    transform: !confirmed && selected === idx ? "translateX(4px)" : "translateX(0)"
                  }}
                >
                  <div style={{
                    width: "28px", height: "28px", borderRadius: "6px",
                    background: labelBg, display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0, fontFamily: "monospace", fontSize: "12px",
                    fontWeight: "bold", color: labelColor, transition: "all 0.2s"
                  }}>
                    {confirmed && idx === q.answer ? "✓" : confirmed && idx === selected && idx !== q.answer ? "✗" : ["A","B","C","D"][idx]}
                  </div>
                  <span style={{ color, fontSize: "15px", lineHeight: "1.5", transition: "color 0.2s" }}>
                    {opt}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Explanation */}
          {confirmed && (
            <div style={{
              margin: "0 32px 24px",
              background: isCorrect ? "rgba(76,175,80,0.08)" : "rgba(65,105,225,0.08)",
              border: `1px solid ${isCorrect ? "rgba(76,175,80,0.3)" : "rgba(65,105,225,0.3)"}`,
              borderRadius: "10px", padding: "16px 20px"
            }}>
              <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                <span style={{ fontSize: "18px" }}>{isCorrect ? "✅" : "💡"}</span>
                <div>
                  <div style={{
                    color: isCorrect ? "#81C784" : "#90CAF9",
                    fontSize: "12px", fontFamily: "monospace", fontWeight: "bold",
                    letterSpacing: "2px", marginBottom: "6px"
                  }}>
                    {isCorrect ? "CORRECT!" : "EXPLANATION"}
                  </div>
                  <p style={{ color: "rgba(200,220,255,0.85)", fontSize: "14px", margin: 0, lineHeight: "1.6" }}>
                    {q.explanation}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Action buttons */}
          <div style={{ padding: "0 32px 28px", display: "flex", justifyContent: "flex-end", gap: "12px" }}>
            {!confirmed ? (
              <button
                onClick={handleConfirm}
                disabled={selected === null}
                style={{
                  background: selected !== null ? "linear-gradient(135deg, #1F4E79, #4169e1)" : "rgba(255,255,255,0.05)",
                  border: selected !== null ? "1px solid rgba(65,105,225,0.6)" : "1px solid rgba(255,255,255,0.1)",
                  color: selected !== null ? "#fff" : "rgba(255,255,255,0.3)",
                  padding: "12px 32px", borderRadius: "8px",
                  fontSize: "14px", fontWeight: "bold", fontFamily: "monospace",
                  letterSpacing: "1px", cursor: selected !== null ? "pointer" : "not-allowed",
                  transition: "all 0.2s"
                }}
              >
                CONFIRM ANSWER →
              </button>
            ) : (
              <button
                onClick={handleNext}
                style={{
                  background: "linear-gradient(135deg, #ED7D31, #e05a10)",
                  border: "1px solid rgba(237,125,49,0.6)",
                  color: "#fff", padding: "12px 32px", borderRadius: "8px",
                  fontSize: "14px", fontWeight: "bold", fontFamily: "monospace",
                  letterSpacing: "1px", cursor: "pointer",
                  boxShadow: "0 4px 20px rgba(237,125,49,0.3)"
                }}
              >
                {current + 1 < questions.length ? "NEXT QUESTION →" : "SEE RESULTS →"}
              </button>
            )}
          </div>
        </div>
      ) : (
        // Results screen
        <div style={{
          position: "relative", zIndex: 1, width: "100%", maxWidth: "680px",
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(65,105,225,0.3)",
          borderRadius: "16px",
          backdropFilter: "blur(12px)",
          overflow: "hidden"
        }}>
          {/* Score hero */}
          <div style={{
            background: "linear-gradient(135deg, rgba(31,78,121,0.9), rgba(65,105,225,0.4))",
            padding: "48px 32px", textAlign: "center",
            borderBottom: "1px solid rgba(65,105,225,0.2)"
          }}>
            <div style={{ fontSize: "56px", marginBottom: "12px" }}>{grade.emoji}</div>
            <div style={{ fontSize: "clamp(48px, 8vw, 72px)", fontWeight: "bold", color: grade.color, lineHeight: 1 }}>
              {pct}%
            </div>
            <div style={{ color: grade.color, fontSize: "20px", fontWeight: "bold", margin: "8px 0 4px" }}>
              {grade.label}
            </div>
            <div style={{ color: "rgba(180,200,255,0.7)", fontSize: "15px" }}>
              You got <strong style={{ color: "#fff" }}>{score}</strong> out of <strong style={{ color: "#fff" }}>{questions.length}</strong> questions correct
            </div>
          </div>

          {/* Per-question review */}
          <div style={{ padding: "28px 32px" }}>
            <div style={{ color: "rgba(180,200,255,0.6)", fontSize: "11px", fontFamily: "monospace", letterSpacing: "3px", marginBottom: "16px" }}>
              QUESTION REVIEW
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {answers.map((a, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: "14px",
                  background: a.correct ? "rgba(76,175,80,0.08)" : "rgba(244,67,54,0.08)",
                  border: `1px solid ${a.correct ? "rgba(76,175,80,0.2)" : "rgba(244,67,54,0.2)"}`,
                  borderRadius: "8px", padding: "12px 16px"
                }}>
                  <div style={{
                    width: "28px", height: "28px", borderRadius: "6px",
                    background: a.correct ? "rgba(76,175,80,0.2)" : "rgba(244,67,54,0.2)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "14px", flexShrink: 0
                  }}>
                    {a.correct ? "✓" : "✗"}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: "rgba(200,220,255,0.9)", fontSize: "13px", lineHeight: "1.4" }}>
                      {questions[i].question}
                    </div>
                    {!a.correct && (
                      <div style={{ color: "rgba(144,202,249,0.7)", fontSize: "12px", marginTop: "4px" }}>
                        Correct: {questions[i].options[questions[i].answer]}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ padding: "0 32px 32px", textAlign: "center" }}>
            <button
              onClick={handleRestart}
              style={{
                background: "linear-gradient(135deg, #1F4E79, #4169e1)",
                border: "1px solid rgba(65,105,225,0.6)",
                color: "#fff", padding: "14px 48px", borderRadius: "8px",
                fontSize: "14px", fontWeight: "bold", fontFamily: "monospace",
                letterSpacing: "1px", cursor: "pointer",
                boxShadow: "0 4px 20px rgba(65,105,225,0.3)"
              }}
            >
              ↺ RETAKE QUIZ
            </button>
          </div>
        </div>
      )}

      <p style={{ position: "relative", zIndex: 1, color: "rgba(100,130,180,0.5)", fontSize: "12px", marginTop: "24px", fontFamily: "monospace" }}>
        Based on the Revit Coordinates Setup Guide
      </p>
    </div>
  );
}
