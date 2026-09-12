import CategoryForm from "@/app/components/admin/categories/CategoryForm";
import { prisma } from "@/lib/prisma";


export default async function EditCategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {

  const { id } = await params;


  const category = await prisma.category.findUnique({
    where: {
      id,
    },
  });


  if (!category) {
    return (
      <div>
        Category not found
      </div>
    );
  }


  return (
    <div className="space-y-8">

      <div>

        <h1 className="text-3xl font-bold">
          Edit Category
        </h1>

        <p className="mt-2 text-gray-500">
          Update category details.
        </p>

      </div>


      <CategoryForm category={category} />

    </div>
  );
}