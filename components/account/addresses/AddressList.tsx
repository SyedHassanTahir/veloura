"use client";

import { useEffect, useState } from "react";
import EmptyAddress from "./EmptyAddress";
import AddressCard from "./AddressCard";
import AddressModal from "./AddressModal";


type Address = {
  id: string;
  fullName: string;
  phone: string;
  address: string;
  city: string;
  province: string;
  postalCode?: string;
  type: "HOME" | "OFFICE" | "OTHER";
  isDefault: boolean;
};



export default function AddressList() {

  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddress, setSelectedAddress] =
    useState<Address | null>(null);

  const [loading, setLoading] = useState(true);



  async function fetchAddresses() {

    try {

      const response = await fetch("/api/address");

      const data = await response.json();

      setAddresses(data);


    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }

  }




  useEffect(() => {

    fetchAddresses();

  }, []);






  async function deleteAddress(id: string) {


    const confirmDelete = window.confirm(
      "Are you sure you want to delete this address?"
    );


    if (!confirmDelete) return;



    await fetch(`/api/address/${id}`, {

      method: "DELETE"

    });



    fetchAddresses();


  }






  function handleEdit(address: Address) {

    setSelectedAddress(address);

  }






  if (loading) {

    return (
      <div className="rounded-2xl bg-white p-10 text-center">
        Loading addresses...
      </div>
    );

  }





  return (

    <>


      {
        addresses.length === 0 ?

          (
            <EmptyAddress />
          )

          :

          (

            <div className="grid gap-6 md:grid-cols-2">


              {
                addresses.map((address) => (

                  <AddressCard

                    key={address.id}

                    {...address}

                    onDelete={deleteAddress}

                    onEdit={handleEdit}

                  />

                ))
              }


            </div>

          )

      }




      {
        selectedAddress && (

          <AddressModal
            address={selectedAddress}
            onClose={() => {
              setSelectedAddress(null);
            }}
            onSuccess={() => {
              fetchAddresses();
            }}
          />

        )
      }



    </>

  );

}