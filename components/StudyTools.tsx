
import React, { useState, useRef, useEffect } from 'react';
import {
  summarizeText,
  answerQuestion,
  explainConcept,
  generateQuiz,
  generateFlashcards,
  planEssay,
  createStudyBuddyChat
} from '../services/geminiService';
import type { QuizQuestion, Flashcard, EssayOutline } from '../types';
import type { Chat } from '@google/genai';


const Loader: React.FC = () => (
  <div className="flex justify-center items-center p-4">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
  </div>
);

const ResultCard: React.FC<{ title: string; children: React.ReactNode; className?: string }> = ({ title, children, className }) => (
  <div className={`mt-6 bg-white/50 p-6 rounded-lg shadow-md border border-gray-200 ${className}`}>
    <h3 className="text-xl font-bold text-gray-800 mb-3">{title}</h3>
    <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">{children}</div>
  </div>
);

// --- Summarize Tool ---
export const SummarizeTool: React.FC = () => {
  const [text, setText] = useState('');
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSummarize = async () => {
    if (!text.trim()) {
      setError('אנא הזן טקסט לסיכום.');
      return;
    }
    setIsLoading(true);
    setError('');
    setSummary('');
    const result = await summarizeText(text);
    setSummary(result);
    setIsLoading(false);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-700 mb-4">סיכום טקסט</h2>
      <p className="text-gray-600 mb-6">הדבק טקסט ארוך וה-AI יסכם אותו עבורך לנקודות העיקריות.</p>
      <textarea
        className="w-full h-48 p-4 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
        placeholder="הדבק כאן את הטקסט שלך..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        aria-label="טקסט לסיכום"
      />
      <button
        onClick={handleSummarize}
        disabled={isLoading}
        className="mt-4 w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 disabled:bg-blue-300 transition-colors duration-300 shadow-md"
      >
        {isLoading ? 'מסכם...' : 'סכם טקסט'}
      </button>
      {error && <p className="text-red-500 mt-4">{error}</p>}
      {isLoading && <Loader />}
      {summary && <ResultCard title="סיכום">{summary}</ResultCard>}
    </div>
  );
};

// --- Q&A Tool ---
export const QATool: React.FC = () => {
  const [context, setContext] = useState('');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAsk = async () => {
    if (!context.trim() || !question.trim()) {
      setError('אנא ספק גם טקסט וגם שאלה.');
      return;
    }
    setIsLoading(true);
    setError('');
    setAnswer('');
    const result = await answerQuestion(context, question);
    setAnswer(result);
    setIsLoading(false);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-700 mb-4">שאלות ותשובות</h2>
      <p className="text-gray-600 mb-6">הדבק טקסט ושאל עליו שאלה. ה-AI יענה בהתבסס על המידע הנתון.</p>
      <textarea
        className="w-full h-40 p-4 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 transition mb-4"
        placeholder="הדבק כאן את טקסט המקור..."
        value={context}
        onChange={(e) => setContext(e.target.value)}
        aria-label="טקסט מקור לשאלה"
      />
      <input
        type="text"
        className="w-full p-4 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 transition"
        placeholder="כתוב כאן את שאלתך..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        aria-label="שאלה על הטקסט"
      />
      <button
        onClick={handleAsk}
        disabled={isLoading}
        className="mt-4 w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 disabled:bg-blue-300 transition-colors duration-300 shadow-md"
      >
        {isLoading ? 'חושב...' : 'שאל'}
      </button>
      {error && <p className="text-red-500 mt-4">{error}</p>}
      {isLoading && <Loader />}
      {answer && <ResultCard title="תשובה">{answer}</ResultCard>}
    </div>
  );
};

// --- Explain Tool ---
export const ExplainTool: React.FC = () => {
  const [concept, setConcept] = useState('');
  const [explanation, setExplanation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleExplain = async () => {
    if (!concept.trim()) {
      setError('אנא הזן מושג להסבר.');
      return;
    }
    setIsLoading(true);
    setError('');
    setExplanation('');
    const result = await explainConcept(concept);
    setExplanation(result);
    setIsLoading(false);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-700 mb-4">הסבר מושגים</h2>
      <p className="text-gray-600 mb-6">לא בטוח לגבי מושג כלשהו? כתוב אותו כאן ותקבל הסבר פשוט וברור.</p>
      <input
        type="text"
        className="w-full p-4 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 transition"
        placeholder="לדוגמה: פוטוסינתזה, משפט פיתגורס..."
        value={concept}
        onChange={(e) => setConcept(e.target.value)}
        aria-label="מושג להסבר"
      />
      <button
        onClick={handleExplain}
        disabled={isLoading}
        className="mt-4 w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 disabled:bg-blue-300 transition-colors duration-300 shadow-md"
      >
        {isLoading ? 'מסביר...' : 'הסבר לי'}
      </button>
      {error && <p className="text-red-500 mt-4">{error}</p>}
      {isLoading && <Loader />}
      {explanation && <ResultCard title={`הסבר על ${concept}`}>{explanation}</ResultCard>}
    </div>
  );
};

// --- Quiz Tool ---
export const QuizTool: React.FC = () => {
  const [text, setText] = useState('');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [revealedAnswers, setRevealedAnswers] = useState<number[]>([]);

  const handleGenerateQuiz = async () => {
    if (!text.trim()) {
      setError('אנא הזן טקסט כדי ליצור ממנו בוחן.');
      return;
    }
    setIsLoading(true);
    setError('');
    setQuestions([]);
    setRevealedAnswers([]);
    try {
        const result = await generateQuiz(text);
        setQuestions(result);
    } catch(e: any) {
        setError(e.message || "שגיאה לא ידועה");
    } finally {
        setIsLoading(false);
    }
  };
  
  const toggleAnswer = (index: number) => {
    setRevealedAnswers(prev => 
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-700 mb-4">יצירת בוחן</h2>
      <p className="text-gray-600 mb-6">הדבק טקסט לימודי וה-AI ייצור עבורך בוחן אמריקאי כדי לבדוק את הידע שלך.</p>
      <textarea
        className="w-full h-48 p-4 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 transition"
        placeholder="הדבק כאן את חומר הלימוד..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        aria-label="טקסט ליצירת בוחן"
      />
      <button
        onClick={handleGenerateQuiz}
        disabled={isLoading}
        className="mt-4 w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 disabled:bg-blue-300 transition-colors duration-300 shadow-md"
      >
        {isLoading ? 'מכין בוחן...' : 'צור בוחן'}
      </button>
      {error && <p className="text-red-500 mt-4">{error}</p>}
      {isLoading && <Loader />}
      {questions.length > 0 && (
        <div className="mt-6 space-y-6">
          <h3 className="text-xl font-bold text-gray-800">הבוחן שלך מוכן:</h3>
          {questions.map((q, index) => (
            <div key={index} className="bg-white/50 p-6 rounded-lg shadow-md border border-gray-200">
              <p className="font-bold text-lg text-gray-800">{index + 1}. {q.question}</p>
              <ul className="mt-4 space-y-2">
                {q.options.map((option, optionIndex) => (
                  <li key={optionIndex} className={`p-3 rounded-md ${revealedAnswers.includes(index) && option === q.correctAnswer ? 'bg-green-100 text-green-800 font-bold' : 'bg-gray-50'}`}>
                    {option}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => toggleAnswer(index)}
                className="mt-4 text-sm font-semibold text-blue-600 hover:underline"
              >
                {revealedAnswers.includes(index) ? 'הסתר תשובה' : 'הצג תשובה'}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};


// --- Flashcard Tool ---
export const FlashcardTool: React.FC = () => {
    const [text, setText] = useState('');
    const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [flippedCard, setFlippedCard] = useState<number | null>(null);

    const handleGenerate = async () => {
        if (!text.trim()) {
            setError('אנא הזן טקסט ליצירת כרטיסיות.');
            return;
        }
        setIsLoading(true);
        setError('');
        setFlashcards([]);
        setFlippedCard(null);
        try {
            const result = await generateFlashcards(text);
            setFlashcards(result);
        } catch (e: any) {
            setError(e.message || "שגיאה לא ידועה");
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-700 mb-4">יצירת כרטיסיות לימוד</h2>
            <p className="text-gray-600 mb-6">הדבק טקסט וה-AI יהפוך אותו לכרטיסיות לימוד אינטראקטיביות לשינון קל.</p>
            <textarea
                className="w-full h-48 p-4 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 transition"
                placeholder="הדבק כאן את חומר הלימוד..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                aria-label="טקסט ליצירת כרטיסיות"
            />
            <button
                onClick={handleGenerate}
                disabled={isLoading}
                className="mt-4 w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 disabled:bg-blue-300 transition-colors duration-300 shadow-md"
            >
                {isLoading ? 'יוצר כרטיסיות...' : 'צור כרטיסיות'}
            </button>
            {error && <p className="text-red-500 mt-4">{error}</p>}
            {isLoading && <Loader />}
            {flashcards.length > 0 && (
                <div className="mt-8">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">כרטיסיות הלימוד שלך (לחץ כדי להפוך):</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {flashcards.map((card, index) => (
                            <div
                                key={index}
                                className={`flashcard h-48 cursor-pointer ${flippedCard === index ? 'is-flipped' : ''}`}
                                onClick={() => setFlippedCard(flippedCard === index ? null : index)}
                            >
                                <div className="flashcard-inner">
                                    <div className="flashcard-front bg-white shadow-lg border border-gray-200">
                                        <h4 className="text-xl font-semibold text-gray-800">{card.term}</h4>
                                    </div>
                                    <div className="flashcard-back bg-blue-50 shadow-lg border border-blue-200">
                                        <p className="text-gray-700">{card.definition}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};


// --- Essay Planner Tool ---
export const EssayPlannerTool: React.FC = () => {
    const [topic, setTopic] = useState('');
    const [outline, setOutline] = useState<EssayOutline | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handlePlan = async () => {
        if (!topic.trim()) {
            setError('אנא הזן נושא למאמר.');
            return;
        }
        setIsLoading(true);
        setError('');
        setOutline(null);
        try {
            const result = await planEssay(topic);
            setOutline(result);
        } catch (e: any) {
            setError(e.message || "שגיאה לא ידועה");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-700 mb-4">מתכנן מאמרים</h2>
            <p className="text-gray-600 mb-6">הזן את נושא המאמר או העבודה שלך, וה-AI יבנה עבורך שלד עם נקודות מרכזיות.</p>
            <input
                type="text"
                className="w-full p-4 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 transition"
                placeholder="לדוגמה: הגורמים למלחמת העולם הראשונה..."
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                aria-label="נושא המאמר"
            />
            <button
                onClick={handlePlan}
                disabled={isLoading}
                className="mt-4 w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 disabled:bg-blue-300 transition-colors duration-300 shadow-md"
            >
                {isLoading ? 'מתכנן...' : 'תכנן מאמר'}
            </button>
            {error && <p className="text-red-500 mt-4">{error}</p>}
            {isLoading && <Loader />}
            {outline && (
                <ResultCard title={`תוכנית למאמר: ${outline.title}`} className="text-right">
                    <div className="space-y-4">
                        <div>
                            <h4 className="font-bold text-lg text-blue-700">מבוא</h4>
                            <p>{outline.introduction}</p>
                        </div>
                        <div>
                            <h4 className="font-bold text-lg text-blue-700">גוף המאמר</h4>
                            <ul className="list-disc list-inside space-y-2 pr-4">
                                {outline.body.map((item, index) => (
                                    <li key={index}>
                                        <span className="font-semibold">{item.point}:</span> {item.elaboration}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                           <h4 className="font-bold text-lg text-blue-700">סיכום</h4>
                           <p>{outline.conclusion}</p>
                        </div>
                    </div>
                </ResultCard>
            )}
        </div>
    );
};

// --- Study Buddy Tool ---
type ChatMessage = {
    role: 'user' | 'model';
    text: string;
};

export const StudyBuddyTool: React.FC = () => {
    const [chat, setChat] = useState<Chat | null>(null);
    const [history, setHistory] = useState<ChatMessage[]>([]);
    const [userInput, setUserInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const chatContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setChat(createStudyBuddyChat());
        setHistory([{role: 'model', text: 'היי! אני חברך ללימודים. על מה נרצה לדבר היום?'}]);
    }, []);
    
    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [history]);

    const handleSendMessage = async () => {
        if (!userInput.trim() || isLoading || !chat) return;

        const text = userInput;
        setUserInput('');
        setHistory(prev => [...prev, { role: 'user', text }]);
        setIsLoading(true);

        try {
            const stream = await chat.sendMessageStream({ message: text });
            let modelResponse = '';
            setHistory(prev => [...prev, { role: 'model', text: '' }]);
            
            for await (const chunk of stream) {
                modelResponse += chunk.text;
                setHistory(prev => {
                    const newHistory = [...prev];
                    newHistory[newHistory.length - 1] = { role: 'model', text: modelResponse };
                    return newHistory;
                });
            }
        } catch (error) {
            console.error(error);
            setHistory(prev => [...prev, {role: 'model', text: 'אוי, נתקלתי בבעיה. נוכל לנסות שוב?'}]);
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <div className="flex flex-col h-[85vh]">
            <h2 className="text-2xl font-bold text-gray-700 mb-4">חבר ללימודים</h2>
            <p className="text-gray-600 mb-6 flex-shrink-0">נהל שיחה עם ה-AI כדי להבין נושאים לעומק, לשאול שאלות המשך ולקבל הסברים.</p>
            
            <div ref={chatContainerRef} className="flex-grow bg-white/60 border border-gray-200 rounded-lg p-4 overflow-y-auto space-y-4">
                {history.map((msg, index) => (
                    <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-xl px-4 py-2 rounded-xl ${msg.role === 'user' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800'}`}>
                            <p className="whitespace-pre-wrap">{msg.text}</p>
                        </div>
                    </div>
                ))}
                {isLoading && (
                     <div className="flex justify-start">
                        <div className="max-w-lg px-4 py-2 rounded-lg bg-gray-200 text-gray-800">
                           <div className="flex items-center gap-2">
                                <span className="h-2 w-2 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                <span className="h-2 w-2 bg-gray-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                <span className="h-2 w-2 bg-gray-500 rounded-full animate-bounce"></span>
                           </div>
                        </div>
                    </div>
                )}
            </div>
            
            <div className="mt-4 flex-shrink-0">
                <div className="flex gap-2">
                    <input
                        type="text"
                        className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 transition"
                        placeholder="כתוב את הודעתך כאן..."
                        value={userInput}
                        onChange={(e) => setUserInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        disabled={isLoading}
                        aria-label="הודעה לצ'אט"
                    />
                    <button
                        onClick={handleSendMessage}
                        disabled={isLoading || !userInput.trim()}
                        className="bg-blue-600 text-white font-bold py-3 px-5 rounded-lg hover:bg-blue-700 disabled:bg-blue-300 transition-colors duration-300 shadow-md"
                        aria-label="שלח הודעה"
                    >
                       <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
                    </button>
                </div>
            </div>
        </div>
    );
};
