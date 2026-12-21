const steps = [
  {
    title: "취향 입력",
    description: "가고 싶은 지역, 일정, 예산, 관심사를 알려주세요.",
  },
  {
    title: "코스 생성",
    description: "입력한 취향에 맞춰 일자별 여행 코스를 만들어 드려요.",
  },
  {
    title: "코스 확인",
    description: "날짜별 방문지와 동선을 한눈에 확인하세요.",
  },
];

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-12 px-6 py-20">
      <section className="flex flex-col gap-4">
        <p className="text-sm font-semibold text-sky-600">맞춤형 여행 코스</p>
        <h1 className="text-4xl font-bold tracking-tight">
          내 취향에 꼭 맞는 여행 코스를 만들어 보세요
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          몇 가지만 알려주시면 일자별 여행 일정을 추천해 드려요.
        </p>
      </section>

      <ol className="grid gap-4 sm:grid-cols-3">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800"
          >
            <span className="text-sm font-semibold text-sky-600">
              {index + 1}단계
            </span>
            <h2 className="mt-1 text-lg font-semibold">{step.title}</h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              {step.description}
            </p>
          </li>
        ))}
      </ol>

      <div>
        <button
          type="button"
          disabled
          className="rounded-full bg-sky-600 px-6 py-3 font-semibold text-white opacity-50"
        >
          여행 코스 만들기 (준비 중)
        </button>
      </div>
    </main>
  );
}
