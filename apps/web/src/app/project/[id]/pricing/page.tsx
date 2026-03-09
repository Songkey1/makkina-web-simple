export default async function PricingPage({
  params: _params,
}: { params: Promise<{ id: string }> }) {
  return (
    <main className="container mx-auto px-4 py-8">
      <div className="mb-4 text-sm text-gray-400">Step 4 of 5</div>
      <h1 className="mb-4 text-2xl font-bold">가격 설계</h1>
      <p className="text-gray-500">가격 정책 설계 구현 예정 (Phase 3)</p>
    </main>
  );
}
