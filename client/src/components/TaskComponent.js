import React, { useState } from 'react';

export default function TaskComponent({ task, onTaskChange, onTaskSubmit, taskData }) {
  const [draggedItem, setDraggedItem] = useState(null);
  const [localTaskData, setLocalTaskData] = useState(taskData);

  const updateLocalData = (key, value) => {
    setLocalTaskData({ ...localTaskData, [key]: value });
  };

  // TEXT INPUT
  if (task.type === 'name-input') {
    return (
      <div className="task name-input-task">
        <h4>Task: Introduce Yourself</h4>
        <p>Tell Wren your name!</p>
        <input
          type="text"
          name="name"
          placeholder="Enter your name..."
          value={localTaskData.name || ''}
          onChange={(e) => {
            updateLocalData('name', e.target.value);
            onTaskChange(e);
          }}
          className="text-input"
        />
        <button
          onClick={() => onTaskSubmit({ name: localTaskData.name })}
          disabled={!localTaskData.name}
          className="btn-submit"
        >
          Tell Wren Your Name 👋
        </button>
      </div>
    );
  }

  // TEXT INPUT (GENERAL)
  if (task.type === 'text-input') {
    return (
      <div className="task text-input-task">
        <h4>{task.description}</h4>
        <textarea
          placeholder="Type your answer here..."
          value={localTaskData.response || ''}
          onChange={(e) => updateLocalData('response', e.target.value)}
          className="text-input"
          rows="4"
        />
        <button
          onClick={() => onTaskSubmit({ response: localTaskData.response })}
          disabled={!localTaskData.response}
          className="btn-submit"
        >
          Submit Answer ✓
        </button>
      </div>
    );
  }

  // DRAG AND DROP SORTING
  if (task.type === 'drag-drop-sorting') {
    return (
      <div className="task drag-drop-task">
        <h4>Task: Sort Objects</h4>
        <p>{task.description}</p>

        <div className="items-grid">
          {task.items.map((item) => (
            <div
              key={item.id}
              className="item"
              style={{ backgroundColor: item.colour }}
              draggable
              onDragStart={() => setDraggedItem(item.colour)}
            >
              <div className="item-label">{item.name}</div>
            </div>
          ))}
        </div>

        <div className="buckets-grid">
          {task.buckets.map((bucket) => (
            <div
              key={bucket}
              className="bucket"
              style={{ borderColor: bucket }}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (draggedItem) {
                  const current = localTaskData[bucket] || [];
                  if (!current.includes(draggedItem)) {
                    updateLocalData(bucket, [...current, draggedItem]);
                  }
                }
              }}
            >
              <div className="bucket-label" style={{ color: bucket }}>
                {bucket.toUpperCase()}
              </div>
              <div className="bucket-items">
                {(localTaskData[bucket] || []).map((colour, idx) => (
                  <div key={idx} className="dropped-item" style={{ backgroundColor: colour }}>
                    ✓
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <button onClick={() => onTaskSubmit(localTaskData)} className="btn-submit">
          Check My Work ✓
        </button>
      </div>
    );
  }

  // SELECTION MATCHING
  if (task.type === 'selection-matching') {
    return (
      <div className="task selection-task">
        <h4>Task: Identify Shapes</h4>
        <p>{task.description}</p>

        <div className="matching-items">
          {task.items.map((item) => (
            <div key={item.id} className="matching-item">
              <div className="item-display">
                <span className="item-emoji">{getEmoji(item.object)}</span>
                <p>{item.object}</p>
              </div>

              <div className="shape-options">
                {task.options.map((option) => (
                  <button
                    key={option}
                    className={`shape-btn ${
                      localTaskData[item.id] === option ? 'selected' : ''
                    }`}
                    onClick={() => updateLocalData(item.id, option)}
                  >
                    {getShapeIcon(option)}
                    <br />
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <button onClick={() => onTaskSubmit(localTaskData)} className="btn-submit">
          Submit Answers ✓
        </button>
      </div>
    );
  }

  // MULTIPLE CHOICE
  if (task.type === 'multiple-choice') {
    return (
      <div className="task multiple-choice-task">
        <h4>{task.description || 'Choose an answer'}</h4>
        <p className="question">{task.question}</p>

        <div className="choice-options">
          {task.options.map((option, idx) => (
            <button
              key={idx}
              className={`choice-btn ${localTaskData.selected === idx ? 'selected' : ''}`}
              onClick={() => updateLocalData('selected', idx)}
            >
              {typeof option === 'string' ? option : option.text}
            </button>
          ))}
        </div>

        <button
          onClick={() => onTaskSubmit({ answer: localTaskData.selected })}
          disabled={localTaskData.selected === undefined}
          className="btn-submit"
        >
          Submit ✓
        </button>
      </div>
    );
  }

  // PATTERN MATCHING
  if (task.type === 'pattern-match' || task.type === 'pattern-recognition') {
    return (
      <div className="task pattern-task">
        <h4>Task: Find Patterns</h4>
        <p>{task.description}</p>

        <div className="pattern-items">
          {task.items.map((item, idx) => (
            <div key={idx} className="pattern-item">
              <p className="pattern-sequence">{item.sequence || item.visual}</p>
              <input
                type="text"
                placeholder="What comes next?"
                value={localTaskData[`pattern_${idx}`] || ''}
                onChange={(e) => updateLocalData(`pattern_${idx}`, e.target.value)}
                className="text-input"
              />
            </div>
          ))}
        </div>

        <button onClick={() => onTaskSubmit(localTaskData)} className="btn-submit">
          Check Patterns ✓
        </button>
      </div>
    );
  }

  // ETHICS DISCUSSION / FAIRNESS DISCUSSION
  if (task.type === 'ethics-discussion' || task.type === 'fairness-discussion' || task.type === 'ethics-scenario') {
    const scenario = task.scenario || task.dilemma || 'Consider this situation...';
    const opts = task.options || [];

    return (
      <div className="task ethics-task">
        <h4>Ethics Discussion</h4>
        <p className="scenario">{scenario}</p>

        {opts.length > 0 && (
          <div className="ethics-options">
            {opts.map((option, idx) => (
              <button
                key={idx}
                className={`ethics-btn ${localTaskData.selected === idx ? 'selected' : ''}`}
                onClick={() => updateLocalData('selected', idx)}
              >
                {typeof option === 'string' ? option : option.text || option.title}
              </button>
            ))}
          </div>
        )}

        <textarea
          placeholder="What do you think? Explain your answer..."
          value={localTaskData.reflection || ''}
          onChange={(e) => updateLocalData('reflection', e.target.value)}
          className="text-input"
          rows="3"
        />

        <button
          onClick={() => onTaskSubmit({
            choice: localTaskData.selected,
            reflection: localTaskData.reflection
          })}
          className="btn-submit"
        >
          Submit Your Thinking ✓
        </button>
      </div>
    );
  }

  // TEACHING GAME
  if (task.type === 'teaching-game') {
    return (
      <div className="task teaching-task">
        <h4>Task: Teach Wren</h4>
        <p>{task.description}</p>

        <div className="teaching-items">
          {task.items?.map((item, idx) => (
            <div key={idx} className="teaching-item">
              <span className="item-emoji" style={{ fontSize: '2rem' }}>
                {item.emoji}
              </span>
              <p>{item.label}</p>
            </div>
          ))}
        </div>

        <textarea
          placeholder="Give examples of this..."
          value={localTaskData.examples || ''}
          onChange={(e) => updateLocalData('examples', e.target.value)}
          className="text-input"
          rows="3"
        />

        <button
          onClick={() => onTaskSubmit({ examples: localTaskData.examples })}
          disabled={!localTaskData.examples}
          className="btn-submit"
        >
          Teach Wren! 🎓
        </button>
      </div>
    );
  }

  // QUIZ
  if (task.type === 'quiz' || task.type === 'reflection-quiz') {
    return (
      <div className="task quiz-task">
        <h4>{task.description || 'Quiz Time'}</h4>

        <div className="quiz-items">
          {task.items?.map((item, idx) => (
            <div key={idx} className="quiz-item">
              <p className="quiz-question"><strong>{item.question || item.prompt}</strong></p>
              {item.options ? (
                <div className="quiz-options">
                  {item.options.map((option, optIdx) => (
                    <button
                      key={optIdx}
                      className={`quiz-option ${
                        localTaskData[`q${idx}`] === optIdx ? 'selected' : ''
                      }`}
                      onClick={() => updateLocalData(`q${idx}`, optIdx)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              ) : (
                <textarea
                  placeholder="Your answer..."
                  value={localTaskData[`q${idx}`] || ''}
                  onChange={(e) => updateLocalData(`q${idx}`, e.target.value)}
                  className="text-input"
                  rows="2"
                />
              )}
            </div>
          ))}
        </div>

        <button onClick={() => onTaskSubmit(localTaskData)} className="btn-submit">
          Submit Quiz ✓
        </button>
      </div>
    );
  }

  // REFLECTION
  if (task.type === 'reflection') {
    return (
      <div className="task reflection-task">
        <h4>Reflection Time</h4>
        <p>Take a moment to think about what you learned...</p>

        <div className="reflection-prompts">
          {task.prompts?.map((prompt, idx) => (
            <div key={idx} className="reflection-item">
              <p><strong>{prompt}</strong></p>
              <textarea
                placeholder="Your thoughts..."
                value={localTaskData[`reflection_${idx}`] || ''}
                onChange={(e) => updateLocalData(`reflection_${idx}`, e.target.value)}
                className="text-input"
                rows="2"
              />
            </div>
          ))}
        </div>

        <button onClick={() => onTaskSubmit(localTaskData)} className="btn-submit">
          Complete Reflection ✓
        </button>
      </div>
    );
  }

  // CLASSIFICATION
  if (task.type === 'classification' || task.type === 'classification-game') {
    return (
      <div className="task classification-task">
        <h4>Task: Classify Items</h4>
        <p>{task.description}</p>

        <div className="classification-items">
          {task.animals?.map((animal, idx) => (
            <div key={idx} className="classification-item">
              <p className="item-name">{animal.name}</p>
              <select
                value={localTaskData[animal.name] || ''}
                onChange={(e) => updateLocalData(animal.name, e.target.value)}
                className="classification-select"
              >
                <option value="">Choose category...</option>
                {task.categories?.map((cat, catIdx) => (
                  <option key={catIdx} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          ))}
        </div>

        <button onClick={() => onTaskSubmit(localTaskData)} className="btn-submit">
          Check Classification ✓
        </button>
      </div>
    );
  }

  // DATA COMPARISON
  if (task.type === 'data-comparison') {
    return (
      <div className="task data-task">
        <h4>Task: Analyze Data</h4>

        <div className="data-sets">
          {task.datasets?.map((dataset, idx) => (
            <div key={idx} className="data-item">
              <h5>{dataset.name}</h5>
              <div className="data-display">
                {Object.entries(dataset.data).map(([key, value]) => (
                  <div key={key} className="data-bar">
                    <span className="data-label">{key}</span>
                    <div className="bar" style={{ width: `${value * 2}px`, height: '30px', backgroundColor: 'var(--primary)' }}>
                      <span className="bar-value">{value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <textarea
          placeholder="What patterns do you notice?"
          value={localTaskData.analysis || ''}
          onChange={(e) => updateLocalData('analysis', e.target.value)}
          className="text-input"
          rows="3"
        />

        <button onClick={() => onTaskSubmit(localTaskData)} className="btn-submit">
          Submit Analysis ✓
        </button>
      </div>
    );
  }

  // PROJECT
  if (task.type === 'project' || task.type === 'group-project' || task.type === 'capstone-project' || task.type === 'field-project' || task.type === 'creative-project') {
    return (
      <div className="task project-task">
        <h4>Project: {task.description}</h4>

        <div className="project-steps">
          {task.steps?.map((step, idx) => (
            <div key={idx} className="project-step">
              <p><strong>Step {idx + 1}:</strong> {step}</p>
              <textarea
                placeholder={`Your work for step ${idx + 1}...`}
                value={localTaskData[`step_${idx}`] || ''}
                onChange={(e) => updateLocalData(`step_${idx}`, e.target.value)}
                className="text-input"
                rows="2"
              />
            </div>
          ))}
        </div>

        <button onClick={() => onTaskSubmit(localTaskData)} className="btn-submit">
          Submit Project ✓
        </button>
      </div>
    );
  }

  // DEFAULT (Unknown task type)
  return (
    <div className="task">
      <p>Task type "{task.type}" not yet implemented</p>
      <button onClick={() => onTaskSubmit({})} className="btn-submit">
        Skip For Now
      </button>
    </div>
  );
}

function getEmoji(object) {
  const emojis = {
    ball: '⚽',
    box: '📦',
    tree: '🌳',
    door: '🚪',
    sun: '☀️',
    tile: '⬜',
    apple: '🍎',
    carrot: '🥕',
    flower: '🌸',
    leaf: '🍃',
    cherry: '🍒',
    blueberry: '🫐'
  };
  return emojis[object] || '❓';
}

function getShapeIcon(shape) {
  const icons = {
    circle: '⭕',
    square: '⬜',
    triangle: '🔺',
    rectangle: '▭'
  };
  return icons[shape] || '?';
}
