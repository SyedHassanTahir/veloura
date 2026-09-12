import AddressModal from "./AddressModal";

export default function EmptyAddress(){

return (

<div className="flex flex-col items-center justify-center rounded-2xl border border-dashed bg-white px-6 py-20 text-center">


<div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#f5efe6] text-4xl">
📍
</div>


<h2 className="text-xl font-semibold text-gray-900">
No saved addresses
</h2>


<p className="mt-2 max-w-md text-sm text-gray-500">
Save your delivery address and enjoy faster checkout with Royal Zahra.
</p>


<div className="mt-6">
<AddressModal />
</div>


</div>

);

}