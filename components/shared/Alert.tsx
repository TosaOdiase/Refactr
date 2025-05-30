// Alert component: Shows success or error messages. Use in tool UIs for feedback.
// Props: type ('success' | 'error'), message (string).

type AlertProps = {
  type: 'success' | 'error';
  message: string;
};

export default function Alert({ type, message }: AlertProps) {
  return (
    <div className={`p-3 rounded mb-4 ${type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{message}</div>
  );
} 