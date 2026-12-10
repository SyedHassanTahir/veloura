import Link from "next/link";
import { Plus } from "lucide-react";
import { prisma } from "@/lib/prisma";
import DeleteCategoryButton 
from "@/app/components/admin/categories/DeleteCategoryButton";
import CategoryStatusToggle from "@/app/components/admin/categories/CategoryStatusToggle";
export default async function CategoriesPage() {

  const categories = await prisma.category.findMany({
  where: {
    isDeleted: false,
  },

  orderBy: {
    createdAt: "desc",
  },

  include: {
    _count: {
      select: {
        products: true,
      },
    },
  },
});


  return (
    <div className="space-y-8">

      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-3xl font-bold">
            Categories
          </h1>

          <p className="mt-2 text-gray-500">
            Manage your product categories.
          </p>
        </div>


        <Link
          href="/admin/categories/new"
          className="
          flex
          items-center
          gap-2
          rounded-xl
          bg-[#C8A45D]
          px-5
          py-3
          font-semibold
          text-black
          transition
          hover:bg-[#c89f28]
          "
        >
          <Plus size={18}/>
          Add Category
        </Link>

      </div>



      <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">

        <table className="w-full">


          <thead className="bg-gray-100">

            <tr>

              <th className="px-6 py-4 text-left">
                Image
              </th>


              <th className="px-6 py-4 text-left">
                Category
              </th>


              <th className="px-6 py-4 text-left">
                Slug
              </th>


              <th className="px-6 py-4 text-left">
                Products
              </th>


              <th className="px-6 py-4 text-left">
                Status
              </th>


              <th className="px-6 py-4 text-left">
                Actions
              </th>


            </tr>

          </thead>



          <tbody>

          {categories.length === 0 ? (

            <tr>

              <td
                colSpan={6}
                className="py-20 text-center text-gray-500"
              >
                No Categories Found
              </td>

            </tr>


          ) : (

            categories.map((category)=>(
              
              <tr
                key={category.id}
                className="border-t"
              >

                <td className="px-6 py-4">

  {category.image ? (

    <img
      src={category.image}
      alt={category.name}
      className="
      h-12
      w-12
      rounded-lg
      object-cover
      "
    />

  ) : (

    <span className="text-gray-400">
      No Image
    </span>

  )}

</td>


                <td className="px-6 py-4 font-medium">
                  {category.name}
                </td>


                <td className="px-6 py-4 text-gray-500">
                  {category.slug}
                </td>


                <td className="px-6 py-4">
                  {category._count.products}
                </td>


                <td className="px-6 py-4">

  <CategoryStatusToggle
  id={category.id}
  status={category.isActive}
/>

</td>


                <td className="px-6 py-4 flex gap-3">

  <Link
    href={`/admin/categories/${category.id}/edit`}
    className="
    rounded-lg
    border
    px-3
    py-1
    text-sm
    "
  >
    Edit
  </Link>


  <DeleteCategoryButton
    id={category.id}
  />

</td>
              </tr>

            ))

          )}

          </tbody>


        </table>

      </div>


    </div>
  );
}