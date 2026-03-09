export default async function ExportPage({ params: _params }: { params: Promise<{ id: string }> }) {
  return (
    <main className="container mx-auto px-4 py-8">
      <div className="mb-4 text-sm text-gray-400">Step 5 of 5</div>
      <h1 className="mb-4 text-2xl font-bold">문서 내보내기</h1>
      <p className="text-gray-500">문서 출력 및 다운로드 구현 예정 (Phase 3)</p>
    </main>
  );
}
