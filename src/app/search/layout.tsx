// 検索ページ専用のレイアウト
export default function SearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="search-container">
      <aside>検索フィルター</aside>
      <main>{children}</main>
    </div>
  );
}
