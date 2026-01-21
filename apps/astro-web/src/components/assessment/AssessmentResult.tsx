import { motion } from 'framer-motion';
import { BarChart3, CheckCircle2, ChevronRight, Clock, Lightbulb,RotateCcw, XCircle } from 'lucide-react';
import React from 'react';

import { cn } from '../../utils/cn';
import { Button } from '../ui/Button';
import { Card, CardContent } from '../ui/Card';
import { CircularProgress } from '../ui/CircularProgress';

interface AssessmentResultProps {
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  timeTaken: string;
  averageTime: string;
  passingScore: number;
  onRetry?: () => void;
  onContinue?: () => void;
  recommendations: string[];
}

export const AssessmentResult: React.FC<AssessmentResultProps> = ({
  score,
  totalQuestions,
  correctAnswers,
  timeTaken,
  averageTime,
  passingScore,
  onRetry,
  onContinue,
  recommendations,
}) => {
  const isPassed = score >= passingScore;

  return (
    <div className="max-w-4xl mx-auto space-y-8 p-4">
      <Card variant="elevated" className={cn(
        'border-t-4',
        isPassed ? 'border-t-success' : 'border-t-error'
      )}>
        <CardContent className="pt-8 pb-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex-1 text-center md:text-left space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                  {isPassed ? (
                    <CheckCircle2 className="w-8 h-8 text-success" />
                  ) : (
                    <XCircle className="w-8 h-8 text-error" />
                  )}
                  <h2 className="text-3xl font-bold text-text-primary">
                    {isPassed ? 'Assessment Passed!' : 'Assessment Failed'}
                  </h2>
                </div>
                <p className="text-text-secondary text-lg">
                  {isPassed 
                    ? "Congratulations! You've successfully completed the assessment and demonstrated proficiency in this topic."
                    : "You didn't reach the passing score this time. Review the recommendations below and try again when you're ready."}
                </p>
              </motion.div>
            </div>

            <div className="flex flex-col items-center space-y-2">
              <CircularProgress 
                value={score} 
                size="xl" 
                variant={isPassed ? 'success' : 'danger'}
                showValue
              />
              <span className="text-sm font-medium text-text-tertiary">
                Passing Score: {passingScore}%
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          icon={<CheckCircle2 className="w-5 h-5 text-success" />}
          label="Correct Answers"
          value={`${correctAnswers} / ${totalQuestions}`}
          subValue={`${Math.round((correctAnswers / totalQuestions) * 100)}% Accuracy`}
        />
        <StatCard 
          icon={<Clock className="w-5 h-5 text-info" />}
          label="Time Taken"
          value={timeTaken}
          subValue={`Avg: ${averageTime}`}
        />
        <StatCard 
          icon={<BarChart3 className="w-5 h-5 text-brand-primary" />}
          label="Performance"
          value={isPassed ? 'Excellence' : 'Needs Review'}
          subValue={isPassed ? 'Top 15% of students' : 'Review key concepts'}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xl font-semibold text-text-primary">
            <Lightbulb className="w-6 h-6 text-warning" />
            <h3>Personalized Recommendations</h3>
          </div>
          <div className="space-y-3">
            {recommendations.map((rec, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="flex items-start gap-3 p-4 bg-surface-secondary rounded-lg border border-border-primary hover:border-brand-primary transition-colors cursor-default"
              >
                <div className="mt-1">
                  <ChevronRight className="w-4 h-4 text-brand-primary" />
                </div>
                <span className="text-text-secondary">{rec}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-center items-center p-8 bg-brand-primary/5 rounded-2xl border-2 border-dashed border-brand-primary/20 space-y-6">
          <div className="text-center space-y-2">
            <h3 className="text-xl font-bold text-text-primary">Ready for the next step?</h3>
            <p className="text-text-secondary max-w-xs">
              {isPassed 
                ? 'You can now proceed to the next module or download your achievement badge.'
                : 'We recommend reviewing the lessons before attempting the assessment again.'}
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            {!isPassed && onRetry && (
              <Button variant="outline" onClick={onRetry} className="gap-2">
                <RotateCcw className="w-4 h-4" />
                Retry Assessment
              </Button>
            )}
            <Button className="gap-2" onClick={onContinue}>
              {isPassed ? 'Continue Learning' : 'Review Lessons'}
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  subValue: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon, label, value, subValue }) => (
  <Card variant="default">
    <CardContent className="p-6">
      <div className="flex items-center gap-3 mb-3">
        {icon}
        <span className="text-sm font-medium text-text-tertiary">{label}</span>
      </div>
      <div className="space-y-1">
        <div className="text-2xl font-bold text-text-primary">{value}</div>
        <div className="text-sm text-text-secondary">{subValue}</div>
      </div>
    </CardContent>
  </Card>
);
