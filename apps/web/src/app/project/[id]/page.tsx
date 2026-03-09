export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="mb-4 text-2xl font-bold">프로젝트 개요</h1>
      <p className="font-mono text-sm text-gray-500">ID: {id}</p>
      <p className="mt-2 text-gray-500">프로젝트 대시보드 구현 예정 (Phase 3)</p>
    </main>
  );
}
