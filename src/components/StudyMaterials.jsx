import { useState } from "react";
import studyMaterials from "../data/studyMaterials";

function StudyMaterials() {
const [selectedTopic, setSelectedTopic] = useState(null);

if (selectedTopic) {
return (
<section className="study-page">
<button
className="study-back-button"
onClick={() => setSelectedTopic(null)}
>
← Back to Topics
</button>

<div
className="study-page-header"
style={{ borderTopColor: selectedTopic.color }}>
<span className="study-label">BEGINNER STUDY GUIDE</span>
<h1>{selectedTopic.title}</h1>
<p>{selectedTopic.description}</p>
<span>{selectedTopic.sections.length} short lessons</span>
</div>

<div className="study-content">
{selectedTopic.sections.map((section, index) => (
  <article className="study-lesson" key={section.heading}>
    <span className="study-lesson-number">
      LESSON {index + 1}
    </span>

    <h2>{section.heading}</h2>
    <p>{section.text}</p>

    <pre>
      <code>{section.code}</code>
    </pre>
  </article>
))}
</div>

<button
className="study-back-button"
onClick={() => setSelectedTopic(null)}
>
← Back to Topics
</button>
</section>
);
}

return (
<section className="study-materials">
<div className="study-section-heading">
<div>
<span className="study-label">LEARN SOMETHING NEW</span>
<h2>Study Materials</h2>
<p>Choose a topic and learn the basics with simple examples.</p>
</div>
<span className="study-topic-count">
{studyMaterials.length} topics
</span>
</div>

<div className="study-topic-grid">
{studyMaterials.map((topic) => (
<article className="study-topic-card" key={topic.id}>
  <div
    className="study-topic-icon"
    style={{
      backgroundColor: `${topic.color}20`,
      color: topic.color,
    }}
  >
    {topic.title === "JavaScript"
      ? "JS"
      : topic.title === "Python"
        ? "P"
        : topic.title === "React"
          ? "R"
          : "Java"}
  </div>

  <h3>{topic.title}</h3>
  <p>{topic.description}</p>

  <span className="study-topic-level">
    Beginner · {topic.sections.length} lessons
  </span>

  <button
    className="study-read-button"
    onClick={() => setSelectedTopic(topic)}
  >
    Read Material
  </button>
</article>
))}
</div>
</section>
);
}

export default StudyMaterials;