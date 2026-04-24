import type { AnalysisResult } from "../types/AnalysisResult";

type Props = {
  result: AnalysisResult | null;
};

export default function ResultView({ result }: Props) {
  if (!result) return null;

  return (
    <div className="mt-4">
      <h3>Result</h3>
      <pre className="bg-light p-3 rounded">
        {JSON.stringify(result, null, 2)}
      </pre>
    </div>
  );
}