export interface CircularProgressProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
  children: React.ReactNode;
  isSelected?: boolean;
  onClick?: () => void;
}

export function CircularProgress({
  percentage,
  size = 80,
  strokeWidth = 6,
  children,
  isSelected = false,
  onClick,
}: CircularProgressProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <button
      onClick={onClick}
      className={`relative transition-all ${
        isSelected ? 'scale-105' : 'hover:scale-105'
      }`}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth={strokeWidth}
        />
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={isSelected ? '#3b82f6' : '#10b981'}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-300"
        />
      </svg>
      
      {/* Content in center */}
      <div
        className={`absolute inset-0 flex items-center justify-center ${
          isSelected ? 'bg-blue-50 rounded-full' : ''
        }`}
      >
        {children}
      </div>
      
      {/* Percentage label */}
      <div className="absolute -bottom-5 left-1/2 transform -translate-x-1/2 text-xs font-medium text-gray-600">
        {percentage}%
      </div>
    </button>
  );
}
