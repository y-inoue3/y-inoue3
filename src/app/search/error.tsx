'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div>
      <h2>検索エラーが発生しました</h2>
      <button onClick={() => reset()}>再試行{error.message}</button>
    </div>
  );
}
