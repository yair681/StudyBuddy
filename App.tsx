
import React, { useState } from 'react';
import { StudyTool } from './types';
import { SummarizeTool, QATool, ExplainTool, QuizTool, FlashcardTool, EssayPlannerTool, StudyBuddyTool } from './components/StudyTools';
import { SummarizeIcon, QAIcon, ExplainIcon, QuizIcon, FlashcardIcon, EssayIcon, ChatIcon } from './components/icons';

const Welcome: React.FC = () => (
    <div className="text-center flex flex-col items-center justify-center h-full">
         <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-6 shadow-2xl">
            <span className="text-white text-5xl font-bold">AI</span>
        </div>
        <h2 className="text-4xl font-extrabold text-gray-800 mb-4">ברוכים הבאים לעוזר הלימודים</h2>
        <p className="text-lg text-gray-600 max-w-2xl">
            כאן תוכלו לסכם טקסטים, לקבל תשובות לשאלות, ליצור בחנים ועוד הרבה יותר.
            בחרו כלי מהתפריט בצד ימין כדי להתחיל.
        </p>
    </div>
);


const App: React.FC = () => {
  const [activeTool, setActiveTool] = useState<StudyTool | null>(null);

  const toolConfig = [
    { id: StudyTool.Summarize, label: 'סיכום', icon: <SummarizeIcon />, component: <SummarizeTool /> },
    { id: StudyTool.QA, label: 'שאלות ותשובות', icon: <QAIcon />, component: <QATool /> },
    { id: StudyTool.Explain, label: 'הסבר מושגים', icon: <ExplainIcon />, component: <ExplainTool /> },
    { id: StudyTool.Quiz, label: 'יצירת בוחן', icon: <QuizIcon />, component: <QuizTool /> },
    { id: StudyTool.Flashcards, label: 'כרטיסיות לימוד', icon: <FlashcardIcon />, component: <FlashcardTool /> },
    { id: StudyTool.EssayPlanner, label: 'תכנון מאמר', icon: <EssayIcon />, component: <EssayPlannerTool /> },
    { id: StudyTool.StudyBuddy, label: 'חבר ללימודים', icon: <ChatIcon />, component: <StudyBuddyTool /> },
  ];

  const renderActiveTool = () => {
    if (activeTool === null) {
        return <Welcome />;
    }
    const active = toolConfig.find(tool => tool.id === activeTool);
    return active ? active.component : <Welcome />;
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-white border-s-2 border-gray-100 p-6 flex flex-col shadow-lg">
        <div className="flex items-center gap-3 mb-10">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white text-2xl font-bold">AI</span>
            </div>
            <h1 className="text-2xl font-extrabold text-gray-800">עוזר לימודים</h1>
        </div>

        <nav className="flex flex-col gap-2">
          {toolConfig.map(({ id, label, icon }) => (
            <button
              key={id}
              onClick={() => setActiveTool(id)}
              className={`flex items-center gap-4 p-3 rounded-lg text-lg transition-colors duration-200 ${
                activeTool === id
                  ? 'bg-blue-500 text-white font-bold shadow-md'
                  : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600'
              }`}
            >
              {icon}
              <span>{label}</span>
            </button>
          ))}
        </nav>
        <footer className="mt-auto text-center text-xs text-gray-400">
            <p>&copy; {new Date().getFullYear()} AI Study Helper</p>
            <p>מופעל על ידי Google Gemini</p>
        </footer>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 md:p-12 overflow-y-auto">
        <div className="max-w-4xl mx-auto h-full">
          {renderActiveTool()}
        </div>
      </main>
    </div>
  );
};

export default App;
