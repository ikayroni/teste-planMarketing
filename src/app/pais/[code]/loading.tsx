export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-[#f7941d] via-[#f9a825] to-[#fbb040]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin" />
        <p className="text-white text-lg font-medium animate-pulse">
          Carregando detalhes do país...
        </p>
      </div>
    </div>
  );
}
