console.log("EDIT PAGE LOADED");
import Link from "next/link";
import { Plus } from "lucide-react";
import { prisma } from "@/lib/prisma";
import ProductStatusToggle from "@/app/components/admin/products/ProductStatusToggle";
import DeleteProductButton from "@/app/components/admin/products/DeleteProductButton";

export default async function ProductsPage() {

  const products = await prisma.product.findMany({

    orderBy: {
      createdAt: "desc",
    },

    include: {

      category: true,

      images: {
        take: 1,
      },

    },

  });



  return (

    <div className="space-y-8">


      {/* Header */}

      <div className="flex items-center justify-between">


        <div>

          <h1 className="text-3xl font-bold">
            Products
          </h1>


          <p className="mt-1 text-gray-500">
            Manage all products in your store.
          </p>


        </div>



        <Link
          href="/admin/products/new"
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
          hover:bg-[#c79d1d]
          "
        >

          <Plus size={18}/>

          Add Product


        </Link>


      </div>





      {/* Products Table */}


      <div className="overflow-x-auto rounded-2xl border bg-white shadow-sm">


        <table className="w-full min-w-[980px]">


          <thead className="bg-gray-100">


            <tr className="text-left">


              <th className="px-6 py-4">
                Image
              </th>


              <th className="px-6 py-4">
                Product
              </th>


              <th className="px-6 py-4">
                Category
              </th>

              <th className="px-6 py-4">
                Gift Type
              </th>

              <th className="px-6 py-4">
                Occasion
              </th>

              <th className="px-6 py-4">
                Weight
              </th>


              <th className="px-6 py-4">
                Price
              </th>


              <th className="px-6 py-4">
                Stock
              </th>


              <th className="px-6 py-4">
                Status
              </th>


              <th className="px-6 py-4">
                Actions
              </th>


            </tr>


          </thead>





          <tbody>


          {
            products.length === 0 ? (

              <tr>

                <td
                  colSpan={10}
                  className="
                  py-20
                  text-center
                  text-gray-500
                  "
                >

                  No products found.

                </td>


              </tr>


            ) : (


              products.map((product)=>(


                <tr

                  key={product.id}

                  className="border-t"

                >




                  {/* Image */}

                  <td className="px-6 py-4">


                    {
                      product.images[0] ? (

                        <img

                          src={product.images[0].imageUrl}

                          alt={product.name}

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

                      )

                    }


                  </td>






                  {/* Product Name */}

                  <td className="px-6 py-4 font-medium">

                    {product.name}

                  </td>







                  {/* Category */}

                  <td className="px-6 py-4">

                    {product.category?.name ?? "—"}

                  </td>

                  <td className="px-6 py-4">
                    {product.giftType ?? "Unclassified"}
                  </td>

                  <td className="px-6 py-4">
                    {product.occasion ?? "—"}
                  </td>

                  <td className="px-6 py-4">
                    {product.weight} kg
                  </td>








                  {/* Price */}

                  <td className="px-6 py-4">

                    Rs {product.price}

                  </td>







                  {/* Stock */}

                  <td className="px-6 py-4">

                    {product.stock}

                  </td>








                  {/* Status */}

                  <td className="px-6 py-4">


                    <ProductStatusToggle

                      id={product.id}

                      status={product.isActive}

                    />


                  </td>







                  {/* Actions */}

                  <td className="px-6 py-4">


                    <div className="flex gap-3">


                      <Link

                        href={`/admin/products/${product.id}/edit`}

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





                      <DeleteProductButton

                        id={product.id}

                      />



                    </div>


                  </td>





                </tr>


              ))


            )

          }


          </tbody>


        </table>


      </div>


    </div>

  );

}