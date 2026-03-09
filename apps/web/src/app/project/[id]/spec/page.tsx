export default async function SpecPage({ params: _params }: { params: Promise<{ id: string }> }) {
  return (
    <main className="container mx-auto px-4 py-8">
      <div className="mb-4 text-sm text-gray-400">Step 2 of 5</div>
      <h1 className="mb-4 text-2xl font-bold">제품 정의</h1>
      <p className="text-gray-500">제품 명세 작성 구현 예정 (Phase 3)</p>
    </main>
  );
}
