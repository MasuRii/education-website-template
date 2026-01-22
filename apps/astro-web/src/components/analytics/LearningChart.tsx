import { motion } from 'framer-motion';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis} from 'recharts';

// Mock Data
const weeklyData = [
  { name: 'Mon', hours: 2.5 },
  { name: 'Tue', hours: 4.2 },
  { name: 'Wed', hours: 3.1 },
  { name: 'Thu', hours: 5.0 },
  { name: 'Fri', hours: 2.8 },
  { name: 'Sat', hours: 1.5 },
  { name: 'Sun', hours: 0.8 },
];

const skillData = [
  { subject: 'Frontend', A: 120, fullMark: 150 },
  { subject: 'Backend', A: 98, fullMark: 150 },
  { subject: 'UI/UX', A: 86, fullMark: 150 },
  { subject: 'DevOps', A: 70, fullMark: 150 },
  { subject: 'Database', A: 110, fullMark: 150 },
];

const distributionData = [
  { name: 'Video Lessons', value: 45 },
  { name: 'Readings', value: 25 },
  { name: 'Quizzes', value: 20 },
  { name: 'Assignments', value: 10 },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

// Mock Heatmap Data (Generated outside component to satisfy purity rules)
const HEATMAP_WEEKS = 12;
const HEATMAP_DAYS = 7;
const heatmapData = Array.from({ length: HEATMAP_WEEKS * HEATMAP_DAYS }, (_, i) => ({
  level: Math.floor(Math.random() * 5), // 0 to 4
  date: new Date(Date.now() - (HEATMAP_WEEKS * HEATMAP_DAYS - i) * 24 * 60 * 60 * 1000).toDateString(),
}));

// Heatmap Component (Custom Implementation)
const ActivityHeatmap = () => {
  const getLevelColor = (level: number) => {
    switch (level) {
      case 0: return 'bg-gray-200 dark:bg-gray-800';
      case 1: return 'bg-blue-200 dark:bg-blue-900';
      case 2: return 'bg-blue-400 dark:bg-blue-700';
      case 3: return 'bg-blue-600 dark:bg-blue-500';
      case 4: return 'bg-blue-800 dark:bg-blue-300';
      default: return 'bg-gray-200 dark:bg-gray-800';
    }
  };

  return (
    <div className="flex flex-col space-y-2">
      <div className="flex justify-between items-center mb-2">
        <h4 className="text-sm font-medium text-text-secondary">Learning Activity (Last 12 Weeks)</h4>
        <div className="flex items-center space-x-1 text-[10px] text-text-secondary font-medium">
          <span>Less</span>
          <div className="w-2 h-2 bg-gray-200 dark:bg-gray-800 rounded-sm"></div>
          <div className="w-2 h-2 bg-blue-200 dark:bg-blue-900 rounded-sm"></div>
          <div className="w-2 h-2 bg-blue-400 dark:bg-blue-700 rounded-sm"></div>
          <div className="w-2 h-2 bg-blue-600 dark:bg-blue-500 rounded-sm"></div>
          <div className="w-2 h-2 bg-blue-800 dark:bg-blue-300 rounded-sm"></div>
          <span>More</span>
        </div>
      </div>
      <div className="grid grid-flow-col grid-rows-7 gap-1 h-32 overflow-x-auto">
        {heatmapData.map((data, i) => (
          <div
            key={i}
            className={`w-3 h-3 rounded-sm ${getLevelColor(data.level)} transition-colors hover:ring-1 hover:ring-blue-500`}
            title={`${data.date}: Level ${data.level}`}
          ></div>
        ))}
      </div>
    </div>
  );
};

export const WeeklyProgressChart = () => (
  <div className="h-[300px] w-full">
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={weeklyData}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
        <XAxis 
          dataKey="name" 
          axisLine={false} 
          tickLine={false} 
          tick={{ fontSize: 12, fill: '#6B7280' }}
        />
        <YAxis 
          axisLine={false} 
          tickLine={false} 
          tick={{ fontSize: 12, fill: '#6B7280' }}
          label={{ value: 'Hours', angle: -90, position: 'insideLeft', style: { fill: '#6B7280' } }}
        />
        <Tooltip 
          cursor={{ fill: 'transparent' }}
          contentStyle={{ 
            borderRadius: '8px', 
            border: 'none', 
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
            backgroundColor: 'white'
          }}
        />
        <Bar 
          dataKey="hours" 
          fill="#3b82f6" 
          radius={[4, 4, 0, 0]} 
          barSize={32}
        />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

export const SkillRadarChart = () => (
  <div className="h-[300px] w-full">
    <ResponsiveContainer width="100%" height="100%">
      <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillData}>
        <PolarGrid stroke="#E5E7EB" />
        <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12, fill: '#6B7280' }} />
        <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
        <Radar
          name="Student"
          dataKey="A"
          stroke="#3b82f6"
          fill="#3b82f6"
          fillOpacity={0.6}
        />
        <Tooltip />
      </RadarChart>
    </ResponsiveContainer>
  </div>
);

export const TimeDistributionChart = () => (
  <div className="h-[300px] w-full">
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={distributionData}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={80}
          paddingAngle={5}
          dataKey="value"
        >
          {distributionData.map((_, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend verticalAlign="bottom" height={36} />
      </PieChart>
    </ResponsiveContainer>
  </div>
);

export const LearningChart = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm"
        role="region"
        aria-label="Learning Activity Chart"
      >
        <h3 className="text-lg font-semibold mb-6 text-gray-900 dark:text-white">Learning Activity</h3>
        <ActivityHeatmap />
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm"
        role="region"
        aria-label="Weekly Study Hours Chart"
      >
        <h3 className="text-lg font-semibold mb-6 text-gray-900 dark:text-white">Weekly Study Hours</h3>
        <WeeklyProgressChart />
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm"
        role="region"
        aria-label="Skill Progression Chart"
      >
        <h3 className="text-lg font-semibold mb-6 text-gray-900 dark:text-white">Skill Progression</h3>
        <SkillRadarChart />
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm"
        role="region"
        aria-label="Time Distribution Chart"
      >
        <h3 className="text-lg font-semibold mb-6 text-gray-900 dark:text-white">Time Distribution</h3>
        <TimeDistributionChart />
      </motion.div>
    </div>
  );
};
