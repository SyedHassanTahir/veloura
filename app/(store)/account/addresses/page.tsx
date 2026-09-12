import AddressList from "@/components/account/addresses/AddressList";
import AddressModal from "@/components/account/addresses/AddressModal";

export default function AddressesPage() {
  return (
    <main
      className="
      min-h-screen
      bg-[#faf9f7]
      px-6
      pt-26
      pb-16
      "
    >

      <div className="mx-auto max-w-6xl">

        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-gray-900">
              My Addresses
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Manage your delivery addresses for a faster checkout experience.
            </p>
          </div>


          <AddressModal />

        </div>


        <div className="mt-10">
          <AddressList />
        </div>


      </div>

    </main>
  );
}