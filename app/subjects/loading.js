export default function SubjectsLoading() {
  return (
    <div className="space-y-4 py-10">
      <div className="h-8 w-48 animate-pulse rounded-lg bg-slate-200" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="h-52 animate-pulse rounded-2xl bg-slate-200" />
        ))}
      </div>
    </div>
  )
}
