export default async function BrainstormPage({
  params: _params,
}: { params: Promise<{ id: string }> }) {
  return (
    <main className="container mx-auto px-4 py-8">
      <div className="mb-4 text-sm text-gray-400">Step 1 of 5</div>
      <h1 className="mb-4 text-2xl font-bold">브레인스토밍</h1>
      <p className="text-gray-500">아이디어 입력 & AI 구조화 구현 예정 (Phase 3)</p>
    </main>
  );
}
