import Categories from "@/app/components/home/Categories";

export default function CategoriesPage() {
  return (
    <main className="min-h-screen bg-[#FAF7F2] pt-16">
      <div className="mx-auto max-w-7xl px-5 pt-10 text-center sm:px-8">
        <h1 className="font-serif text-3xl font-medium text-[#171714] sm:text-4xl">
          Gift Categories
        </h1>
      </div>
      <Categories />
    </main>
  );
}
