// ProgressBar component: Shows upload or conversion progress. Use in tool UIs to indicate progress.
// Props: progress (0-100).

type ProgressBarProps = {
  progress: number; // 0-100
};

export default function ProgressBar({ progress }: ProgressBarProps) {
  return (
    <div className="w-full bg-gray-200 rounded h-3">
      <div
        className="bg-blue-500 h-3 rounded transition-all"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
} 