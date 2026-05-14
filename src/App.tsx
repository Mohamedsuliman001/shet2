/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useState, useRef } from 'react';
import { 
  trueFalseQuestions, 
  mcqQuestions, 
  matchingQuestions, 
  matchingAnswersList, 
  essayQuestions 
} from './data';
import { CheckCircle2, XCircle, ArrowRight, BookOpen, RefreshCw, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type AnswerRecord = {
  selected: string;
  isCorrect: boolean;
};

export default function App() {
  const [hasStarted, setHasStarted] = useState(false);
  const [answers, setAnswers] = useState<Record<string, AnswerRecord>>({});
  const [isFinished, setIsFinished] = useState(false);
  const totalObjective = trueFalseQuestions.length + mcqQuestions.length + matchingQuestions.length;
  const answeredCount = Object.keys(answers).length;
  const progressPercent = Math.round((answeredCount / totalObjective) * 100);

  const tfRef = useRef<HTMLDivElement>(null);
  const mcqRef = useRef<HTMLDivElement>(null);
  const matchRef = useRef<HTMLDivElement>(null);
  const essayRef = useRef<HTMLDivElement>(null);

  const scrollToRef = (ref: React.RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAnswer = (id: string, selected: string, isCorrect: boolean) => {
    if (!answers[id]) {
      setAnswers(prev => ({
        ...prev,
        [id]: { selected, isCorrect }
      }));
    }
  };

  const handleFinish = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsFinished(true);
  };

  const handleRestart = () => {
    setAnswers({});
    setIsFinished(false);
    setHasStarted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!hasStarted) {
    return (
      <div className="min-h-screen bg-[#F0F2F5] flex flex-col items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-[1.25rem] shadow-[0_10px_25px_-5px_rgba(0,0,0,0.05)] border border-[#edf2f7] w-full max-w-2xl p-8 sm:p-12 text-center"
        >
          <BookOpen className="w-20 h-20 mx-auto text-blue-600 mb-6" />
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4 leading-tight">
            اختبار إعداد وتصميم خطة البحث
          </h1>
          <p className="text-lg text-blue-600 font-semibold mb-6">
            قام بأعداده المهندس محمد أبوغفة
          </p>
          <p className="text-slate-600 mb-10 leading-relaxed max-w-lg mx-auto">
            اختبر فهمك للمحاضرة من خلال أسئلة صح وخطأ، اختيار من متعدد، توصيل، وأسئلة مقالية. يتضمن الاختبار 90 سؤالاً موضوعياً لتحديد مستواك.
          </p>
          <button 
            onClick={() => {
              setHasStarted(true);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-10 rounded-full transition-all shadow-lg text-lg w-full sm:w-auto mx-auto"
          >
            ابدأ الاختبار الآن
            <ArrowRight className="w-5 h-5 rotate-180" />
          </button>
        </motion.div>
      </div>
    );
  }

  if (isFinished) {
    const correctCount = Object.values(answers).filter((a) => (a as AnswerRecord).isCorrect).length;
    const arrayValues = Object.values(answers);
    const incorrectCount = arrayValues.length - correctCount;
    // Calculate out of totalObjective, assuming unanaswered are wrong
    const finalPercent = Math.round((correctCount / totalObjective) * 100);

    let evaluation = "";
    if (finalPercent >= 90) evaluation = "ممتاز جدًا";
    else if (finalPercent >= 80) evaluation = "ممتاز";
    else if (finalPercent >= 70) evaluation = "جيد جدًا";
    else if (finalPercent >= 60) evaluation = "جيد";
    else if (finalPercent >= 50) evaluation = "مقبول";
    else evaluation = "يحتاج إلى مراجعة المحاضرة";

    return (
      <div className="min-h-screen pb-12 bg-[#F0F2F5] flex flex-col items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-[1.25rem] shadow-[0_10px_25px_-5px_rgba(0,0,0,0.05)] border border-[#edf2f7] w-full max-w-2xl p-8 text-center"
        >
          <Award className="w-20 h-20 mx-auto text-blue-600 mb-6" />
          <h1 className="text-3xl font-bold mb-2">التقييم النهائي</h1>
          <p className="text-slate-500 mb-8">نشكرك على إتمام الاختبار!</p>
          
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            <div className="bg-slate-50 p-4 rounded-xl">
              <div className="text-slate-500 text-sm mb-1">الأسئلة الكلية</div>
              <div className="text-2xl font-bold text-slate-800">{totalObjective}</div>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl">
              <div className="text-slate-500 text-sm mb-1">الأسئلة المجابة</div>
              <div className="text-2xl font-bold text-blue-600">{answeredCount}</div>
            </div>
            <div className="bg-green-50 p-4 rounded-xl">
              <div className="text-green-600 text-sm mb-1">إجابات صحيحة</div>
              <div className="text-2xl font-bold text-green-700">{correctCount}</div>
            </div>
            <div className="bg-red-50 p-4 rounded-xl">
              <div className="text-red-600 text-sm mb-1">إجابات خاطئة</div>
              <div className="text-2xl font-bold text-red-700">{incorrectCount + (totalObjective - answeredCount)}</div>
            </div>
            <div className="bg-blue-50 p-4 rounded-xl col-span-2 lg:col-span-2">
              <div className="text-blue-600 text-sm mb-1">النسبة المئوية</div>
              <div className="text-3xl font-bold text-blue-700">{finalPercent}%</div>
            </div>
          </div>

          <div className="mb-10">
            <h3 className="text-lg text-slate-600 mb-2">التقييم اللفظي:</h3>
            <div className="text-4xl font-bold text-slate-800">{evaluation}</div>
          </div>

          <button 
            onClick={handleRestart}
            className="flex items-center justify-center gap-2 w-full sm:w-auto mx-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-md hover:shadow-lg"
          >
            <RefreshCw className="w-5 h-5" />
            إعادة الاختبار
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F0F2F5] pb-20 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-black/10">
        <div className="max-w-4xl mx-auto px-4 py-4 sm:py-5">
          <h1 className="text-xl sm:text-2xl font-bold text-center text-slate-800 leading-tight">
            اختبار إعداد وتصميم خطة البحث
          </h1>

          {/* Navigation Buttons */}
          <div className="flex flex-wrap justify-center gap-2 mt-4">
            <NavBtn onClick={() => scrollToRef(tfRef)}>صح وخطأ</NavBtn>
            <NavBtn onClick={() => scrollToRef(mcqRef)}>خيارات</NavBtn>
            <NavBtn onClick={() => scrollToRef(matchRef)}>توصيل</NavBtn>
            <NavBtn onClick={() => scrollToRef(essayRef)}>مقال</NavBtn>
          </div>

          {/* Progress Bar */}
          <div className="mt-5">
            <div className="flex justify-between items-center mb-1 text-xs sm:text-sm font-medium text-slate-600 max-w-2xl mx-auto">
              <span>تمت الإجابة على {answeredCount} من {totalObjective} سؤالاً موضوعياً</span>
              <span>{progressPercent}%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2 max-w-2xl mx-auto overflow-hidden">
              <div 
                className="h-full bg-blue-600 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto px-4 mt-8 space-y-12 pb-[120px]">
        {/* Section 1: True / False */}
        <section ref={tfRef} className="scroll-mt-8">
          <SectionHeader title="القسم الأول: أسئلة الصح والخطأ" />
          <div className="grid gap-4 mt-6">
            {trueFalseQuestions.map((q, idx) => (
              <TFCard 
                key={q.id} 
                num={idx + 1} 
                question={q.question} 
                correctAnswer={q.answer}
                record={answers[q.id]}
                onAnswer={(sel: string, isCorr: boolean) => handleAnswer(q.id, sel, isCorr)}
              />
            ))}
          </div>
        </section>

        {/* Section 2: MCQ */}
        <section ref={mcqRef} className="scroll-mt-8">
          <SectionHeader title="القسم الثاني: أسئلة الاختيار من متعدد" />
          <div className="grid gap-4 mt-6">
            {mcqQuestions.map((q, idx) => (
              <MCQCard 
                key={q.id} 
                num={idx + 1} 
                question={q.question}
                options={q.options}
                correctAnswer={q.answer}
                record={answers[q.id]}
                onAnswer={(sel: string, isCorr: boolean) => handleAnswer(q.id, sel, isCorr)}
              />
            ))}
          </div>
        </section>

        {/* Section 3: Matching */}
        <section ref={matchRef} className="scroll-mt-8">
          <SectionHeader title="القسم الثالث: أسئلة التوصيل" />
          <div className="grid gap-4 mt-6">
            {matchingQuestions.map((q, idx) => (
              <MatchCard 
                key={q.id} 
                num={idx + 1} 
                question={q.question}
                correctAnswer={q.answer}
                record={answers[q.id]}
                onAnswer={(sel: string, isCorr: boolean) => handleAnswer(q.id, sel, isCorr)}
              />
            ))}
          </div>
        </section>

        {/* Section 4: Essay */}
        <section ref={essayRef} className="scroll-mt-8">
          <SectionHeader title="القسم الرابع: الأسئلة المقالية" />
          <p className="text-slate-500 mb-6 text-sm">ملاحظة: هذه الأسئلة للمراجعة الذاتية فقط ولا تدخل في حساب الدرجة النهائية.</p>
          <div className="grid gap-6 mt-4">
            {essayQuestions.map((q, idx) => (
              <EssayCard key={q.id} num={idx + 1} question={q.question} modelAnswer={q.modelAnswer} />
            ))}
          </div>
        </section>

        {/* Finish Button */}
        <div className="fixed bottom-16 left-0 right-0 flex justify-center pb-4 z-40 pointer-events-none">
          <button 
            onClick={handleFinish}
            className="pointer-events-auto flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition-all shadow-lg text-lg justify-center"
          >
            إنهاء الاختبار وعرض التقييم
            <ArrowRight className="w-5 h-5 rotate-180" />
          </button>
        </div>
      </main>

      <footer className="bg-white h-[60px] flex items-center justify-center text-slate-500 text-sm border-t border-slate-200 z-50 relative">
        © 2026 - قام بأعداده المهندس محمد أبوغفة
      </footer>
    </div>
  );
}

// Subcomponents

const NavBtn = ({ children, onClick }: { children: React.ReactNode, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className="bg-slate-100 hover:bg-slate-200 text-slate-600 text-sm font-semibold py-3 px-6 rounded-xl transition-colors"
  >
    {children}
  </button>
);

const SectionHeader = ({ title }: { title: string }) => (
  <div className="flex items-center gap-3 border-b-2 border-slate-200 pb-3">
    <BookOpen className="w-6 h-6 text-blue-600" />
    <h2 className="text-xl sm:text-2xl font-bold text-slate-800">{title}</h2>
  </div>
);

const Feedback = ({ record, correctAnswer }: { record: AnswerRecord, correctAnswer: string }) => {
  if (!record) return null;
  return (
    <motion.div 
      initial={{ opacity: 0, height: 0, marginTop: 0 }}
      animate={{ opacity: 1, height: 'auto', marginTop: 12 }}
      className={`p-3 sm:p-4 rounded-lg flex items-start gap-3 ${record.isCorrect ? 'bg-green-50' : 'bg-red-50'}`}
    >
      {record.isCorrect ? (
        <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
      ) : (
        <XCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
      )}
      <div>
        <div className={`font-bold ${record.isCorrect ? 'text-green-700' : 'text-red-700'}`}>
          {record.isCorrect ? "إجابة صحيحة" : "إجابة خاطئة"}
        </div>
        {!record.isCorrect && (
          <div className="mt-1 text-sm text-slate-700">
            <span className="font-semibold">الإجابة الصحيحة هي:</span> {correctAnswer}
          </div>
        )}
      </div>
    </motion.div>
  );
};

const TFCard = ({ num, question, correctAnswer, record, onAnswer }: any) => {
  return (
    <div className="bg-white rounded-[1.25rem] shadow-[0_10px_25px_-5px_rgba(0,0,0,0.05)] border border-[#edf2f7] p-6 transition-shadow hover:shadow-md">
      <div className="flex gap-3 mb-4">
        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold shrink-0">{num}</div>
        <p className="text-slate-800 font-bold leading-relaxed mt-1 text-base sm:text-lg">{question}</p>
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        {['صح', 'خطأ'].map(opt => (
          <button
            key={opt}
            disabled={!!record}
            onClick={() => onAnswer(opt, opt === correctAnswer)}
            className={`w-full text-right p-4 rounded-xl border-2 transition-colors font-semibold
              ${record?.selected === opt 
                  ? (record.isCorrect ? 'bg-emerald-50 border-emerald-500 text-emerald-900' : 'bg-red-50 border-red-500 text-red-900')
                  : 'bg-white border-slate-200 text-slate-700 hover:border-blue-600 hover:bg-blue-50'
               }
               ${record && record.selected !== opt && opt === correctAnswer && !record.isCorrect ? 'bg-emerald-50 border-emerald-500 text-emerald-900' : ''}
              disabled:cursor-default
            `}
          >
            {opt}
          </button>
        ))}
      </div>
      <Feedback record={record} correctAnswer={correctAnswer} />
    </div>
  );
};

const MCQCard = ({ num, question, options, correctAnswer, record, onAnswer }: any) => {
  return (
    <div className="bg-white rounded-[1.25rem] shadow-[0_10px_25px_-5px_rgba(0,0,0,0.05)] border border-[#edf2f7] p-6 transition-shadow hover:shadow-md">
      <div className="flex gap-3 mb-4">
        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold shrink-0">{num}</div>
        <p className="text-slate-800 font-bold leading-relaxed mt-1 text-base sm:text-lg">{question}</p>
      </div>
      <div className="flex flex-col">
        {options.map((opt: string) => (
          <button
            key={opt}
            disabled={!!record}
            onClick={() => onAnswer(opt, opt === correctAnswer)}
            className={`w-full text-right p-4 rounded-xl border-2 transition-colors font-semibold mb-3 last:mb-0
              ${record?.selected === opt 
                  ? (record.isCorrect ? 'bg-emerald-50 border-emerald-500 text-emerald-900' : 'bg-red-50 border-red-500 text-red-900')
                  : 'bg-white border-slate-200 text-slate-700 hover:border-blue-600 hover:bg-blue-50'
               }
               ${record && record.selected !== opt && opt === correctAnswer && !record.isCorrect ? 'bg-emerald-50 border-emerald-500 text-emerald-900' : ''}
              disabled:cursor-default
            `}
          >
            {opt}
          </button>
        ))}
      </div>
      <Feedback record={record} correctAnswer={correctAnswer} />
    </div>
  );
};

const MatchCard = ({ num, question, correctAnswer, record, onAnswer }: any) => {
  return (
    <div className="bg-white rounded-[1.25rem] shadow-[0_10px_25px_-5px_rgba(0,0,0,0.05)] border border-[#edf2f7] p-6 transition-shadow hover:shadow-md">
      <div className="flex gap-3 mb-4">
        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold shrink-0">{num}</div>
        <p className="text-slate-800 font-bold leading-relaxed mt-1 text-base sm:text-lg">{question}</p>
      </div>
      <div>
        <select 
          disabled={!!record}
          value={record?.selected || ""}
          onChange={(e) => {
            const val = e.target.value;
            if (val) {
              onAnswer(val, val === correctAnswer);
            }
          }}
          className={`w-full p-4 border-2 rounded-xl text-slate-700 font-semibold focus:ring-2 focus:ring-blue-500 outline-none transition-colors
            ${record 
                ? (record.isCorrect ? 'bg-emerald-50 border-emerald-500 text-emerald-900' : 'bg-red-50 border-red-500 text-red-900') 
                : 'bg-white border-slate-200 hover:border-blue-600'}
            disabled:opacity-100
          `}
        >
          <option value="" disabled>اختر الإجابة المناسبة...</option>
          {matchingAnswersList.map((opt, i) => (
             <option key={i} value={opt}>{opt}</option>
          ))}
        </select>
      </div>
      <Feedback record={record} correctAnswer={correctAnswer} />
    </div>
  );
};

const EssayCard = ({ num, question, modelAnswer }: any) => {
  const [showAnswer, setShowAnswer] = useState(false);
  
  return (
    <div className="bg-white rounded-[1.25rem] shadow-[0_10px_25px_-5px_rgba(0,0,0,0.05)] border border-[#edf2f7] p-6 transition-shadow hover:shadow-md">
      <div className="flex gap-3 mb-4">
        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold shrink-0">{num}</div>
        <p className="text-slate-800 font-bold leading-relaxed mt-1 text-base sm:text-lg">{question}</p>
      </div>
      <div>
        <textarea 
          className="w-full p-4 border-2 border-slate-200 rounded-xl bg-white text-slate-800 focus:ring-2 focus:ring-blue-500 outline-none transition-colors resize-y min-h-[120px]"
          placeholder="اكتب إجابتك هنا للمراجعة الذاتية..."
        />
        <div className="mt-4">
          <button 
            onClick={() => setShowAnswer(!showAnswer)}
            className="bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors hover:bg-slate-700"
          >
            {showAnswer ? 'إخفاء نموذج الإجابة' : 'عرض نموذج الإجابة'}
          </button>
          
          <AnimatePresence>
            {showAnswer && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-4 p-4 bg-slate-50 border-r-4 border-blue-500 rounded text-slate-700">
                  <h4 className="font-bold mb-2">نموذج الإجابة:</h4>
                  <p className="leading-relaxed text-sm sm:text-base">{modelAnswer}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
