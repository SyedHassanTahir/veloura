import CategoryForm from "@/app/components/admin/categories/CategoryForm";

export default function NewCategoryPage() {
  return (
    <div className="space-y-8">

      <div>

        <h1 className="text-3xl font-bold">
          Add Category
        </h1>

        <p className="mt-2 text-gray-500">
          Create a new category.
        </p>

      </div>

      <CategoryForm />

    </div>
  );
}