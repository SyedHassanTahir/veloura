"use client";

import { useEffect, useState } from "react";
import ImageUpload from "@/components/ui/ImageUpload";
import { useStore } from "@/app/context/StoreContext";
import AddressSelector from "@/components/checkout/AddressSelector";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";


interface StoreSettings {
  jazzcash: string | null;
  easypaisa: string | null;
  askariBank: string | null;
}


interface CheckoutForm {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;

  paymentMethod: string;
  transactionId: string;
  paymentProof: string;
}


interface FormErrors {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;

  paymentMethod: string;
  transactionId: string;
  paymentProof: string;
}



export default function CheckoutPage() {


  const { cart, clearCart } = useStore();

  const router = useRouter();

  const { data: session, status } = useSession();



  const [settings, setSettings] = useState<StoreSettings>({
    jazzcash: null,
    easypaisa: null,
    askariBank: null,
  });



  const [form, setForm] = useState<CheckoutForm>({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",

    paymentMethod: "",
    transactionId: "",
    paymentProof: "",
  });



  const [errors, setErrors] = useState<FormErrors>({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",

    paymentMethod: "",
    transactionId: "",
    paymentProof: "",
  });



  const [loading, setLoading] = useState(false);



  useEffect(() => {

    async function loadSettings() {

      try {

        const res = await fetch("/api/admin/settings");

        const data = await res.json();


        if (data.settings) {

          setSettings({
            jazzcash: data.settings.jazzcash,
            easypaisa: data.settings.easypaisa,
            askariBank: data.settings.askariBank,
          });

        }


      } catch (error) {

        console.log(error);

      }

    }


    loadSettings();


  }, []);




  const subtotal = cart.reduce(

    (total, item) =>

      total + item.price * item.quantity,

    0

  );




  useEffect(() => {


    if (status === "loading") return;


    if (!session) {

      router.replace("/login?callbackUrl=/checkout");

    }


  }, [session, status, router]);





  useEffect(() => {


    if (session?.user?.email) {

      setForm((prev) => ({

        ...prev,

        email: session.user.email ?? "",

      }));

    }


  }, [session]);





  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {

    const { name, value } = e.target;


    setForm((prev) => ({

      ...prev,

      [name]: value,

    }));


    setErrors((prev) => ({

      ...prev,

      [name]: "",

    }));

  }





  function handleAddressSelect(address: any) {

    setForm((prev) => ({

      ...prev,

      fullName: address.fullName,

      phone: address.phone,

      address: address.address,

      city: address.city,

      postalCode: address.postalCode || "",

    }));

  }
    function validateForm() {

    let valid = true;


    const newErrors: FormErrors = {

      fullName: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      postalCode: "",

      paymentMethod: "",
      transactionId: "",
      paymentProof: "",

    };



    if (!form.fullName.trim()) {

      newErrors.fullName = "Full name is required";
      valid = false;

    }



    if (!form.email.trim()) {

      newErrors.email = "Email is required";
      valid = false;

    }



    if (!form.phone.trim()) {

      newErrors.phone = "Phone number is required";
      valid = false;

    }



    if (!form.address.trim()) {

      newErrors.address = "Address is required";
      valid = false;

    }



    if (!form.city.trim()) {

      newErrors.city = "City is required";
      valid = false;

    }



    if (!form.postalCode.trim()) {

      newErrors.postalCode = "Postal code is required";
      valid = false;

    }



    if (!form.paymentMethod) {

      newErrors.paymentMethod = "Select payment method";
      valid = false;

    }



    if (!form.transactionId.trim()) {

      newErrors.transactionId = "Transaction ID is required";
      valid = false;

    }



    if (!form.paymentProof) {

      newErrors.paymentProof = "Payment screenshot is required";
      valid = false;

    }



    setErrors(newErrors);


    return valid;

  }






  async function handlePlaceOrder() {


    if (!validateForm()) return;



    setLoading(true);



    try {


      const res = await fetch("/api/orders", {

        method: "POST",


        headers: {

          "Content-Type": "application/json",

        },


        body: JSON.stringify({

          customerName: form.fullName,

          email: form.email,

          phone: form.phone,

          address: form.address,

          city: form.city,

          postalCode: form.postalCode,


          subtotal,

          total: subtotal,


          cart,


          paymentMethod: form.paymentMethod,

          transactionId: form.transactionId,

          paymentProof: form.paymentProof,


        }),


      });





      const data = await res.json();




      if (!res.ok) {


        if (res.status === 401) {

          router.push("/login?callbackUrl=/checkout");

          return;

        }


        alert(data.message || "Order failed");

        return;


      }





      clearCart();


      router.push("/order-success");



    } catch (error) {


      console.log(error);


      alert("Something went wrong while placing order");


    } finally {


      setLoading(false);


    }


  }






  if (status === "loading") {


    return (

      <div className="flex min-h-screen items-center justify-center">


        <p className="text-lg font-medium">

          Loading...

        </p>


      </div>

    );


  }






  if (!session) {


    return null;


  }






  return (

    <main

      className="

      min-h-screen

      bg-[#faf9f7]

      px-6

      pt-32

      pb-16

      "

    >



      <div className="mx-auto max-w-7xl">



        <h1

          className="

          text-4xl

          font-bold

          text-gray-900

          "

        >

          Checkout

        </h1>


        <div
          className="
          mt-10
          grid
          gap-10
          lg:grid-cols-[1fr_380px]
          "
        >


          {/* LEFT SIDE */}

          <div className="space-y-8">


            <AddressSelector
              onSelect={handleAddressSelect}
            />



            {/* BILLING DETAILS */}

            <div
              className="
              rounded-3xl
              bg-white
              p-8
              shadow-sm
              "
            >

              <h2
                className="
                text-2xl
                font-bold
                "
              >
                Billing Details
              </h2>



              <div className="mt-8 space-y-5">


                <input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  value={form.fullName}
                  onChange={handleChange}
                  className="
                  w-full
                  rounded-xl
                  border
                  p-4
                  "
                />


                {
                  errors.fullName &&
                  <p className="text-sm text-red-500">
                    {errors.fullName}
                  </p>
                }



                <input
                  type="email"
                  name="email"
                  readOnly
                  placeholder="Email Address"
                  value={form.email}
                  className="
                  w-full
                  rounded-xl
                  border
                  p-4
                  "
                />



                {
                  errors.email &&
                  <p className="text-sm text-red-500">
                    {errors.email}
                  </p>
                }



                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={handleChange}
                  className="
                  w-full
                  rounded-xl
                  border
                  p-4
                  "
                />



                {
                  errors.phone &&
                  <p className="text-sm text-red-500">
                    {errors.phone}
                  </p>
                }





                <input
                  type="text"
                  name="address"
                  placeholder="Shipping Address"
                  value={form.address}
                  onChange={handleChange}
                  className="
                  w-full
                  rounded-xl
                  border
                  p-4
                  "
                />



                {
                  errors.address &&
                  <p className="text-sm text-red-500">
                    {errors.address}
                  </p>
                }





                <div
                  className="
                  grid
                  gap-5
                  md:grid-cols-2
                  "
                >


                  <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={form.city}
                    onChange={handleChange}
                    className="
                    rounded-xl
                    border
                    p-4
                    "
                  />



                  <input
                    type="text"
                    name="postalCode"
                    placeholder="Postal Code"
                    value={form.postalCode}
                    onChange={handleChange}
                    className="
                    rounded-xl
                    border
                    p-4
                    "
                  />


                </div>



                {
                  (errors.city || errors.postalCode) &&
                  <p className="text-sm text-red-500">

                    {
                      errors.city || errors.postalCode
                    }

                  </p>
                }



              </div>


            </div>





            {/* PAYMENT SECTION */}


            <div
              className="
              rounded-3xl
              bg-white
              p-8
              shadow-sm
              "
            >


              <h2
                className="
                text-2xl
                font-bold
                "
              >
                Payment Method
              </h2>



              <div className="mt-6 space-y-4">


<label
className="
cursor-pointer
block
rounded-xl
border
p-4
"
>

<div className="flex items-center gap-3">

<input
type="radio"
name="paymentMethod"
value="JAZZCASH"
checked={form.paymentMethod === "JAZZCASH"}
onChange={handleChange}
/>

<span className="font-semibold">
JazzCash
</span>

</div>


{
form.paymentMethod === "JAZZCASH" && (

<div
className="
mt-3
rounded-lg
bg-[#faf9f7]
p-3
text-sm
text-gray-700
"
>

Send Payment To:

<br/>

<span className="font-bold text-black">
{settings.jazzcash || "Not Available"}
</span>


</div>

)
}


</label>





<label
className="
cursor-pointer
block
rounded-xl
border
p-4
"
>


<div className="flex items-center gap-3">

<input
type="radio"
name="paymentMethod"
value="EASYPAISA"
checked={form.paymentMethod === "EASYPAISA"}
onChange={handleChange}
/>


<span className="font-semibold">
Easypaisa
</span>


</div>



{
form.paymentMethod === "EASYPAISA" && (

<div
className="
mt-3
rounded-lg
bg-[#faf9f7]
p-3
text-sm
text-gray-700
"
>

Send Payment To:

<br/>

<span className="font-bold text-black">
{settings.easypaisa || "Not Available"}
</span>


</div>

)

}


</label>







<label
className="
cursor-pointer
block
rounded-xl
border
p-4
"
>


<div className="flex items-center gap-3">

<input
type="radio"
name="paymentMethod"
value="ASKARI_BANK"
checked={form.paymentMethod === "ASKARI_BANK"}
onChange={handleChange}
/>


<span className="font-semibold">
Askari Bank
</span>


</div>




{
form.paymentMethod === "ASKARI_BANK" && (

<div
className="
mt-3
rounded-lg
bg-[#faf9f7]
p-3
text-sm
text-gray-700
"
>

Send Payment To:

<br/>

<span className="font-bold text-black">
{settings.askariBank || "Not Available"}
</span>


</div>

)

}


</label>



</div>
              {
                errors.paymentMethod &&
                <p className="mt-2 text-sm text-red-500">
                  {errors.paymentMethod}
                </p>
              }



              <div
                className="
                mt-6
                rounded-xl
                bg-[#faf9f7]
                p-5
                "
              >

                <p className="font-semibold">
                  How to pay?
                </p>


                <p className="mt-3 text-sm text-gray-600">
                  1. Select payment method.
                  <br/>
                  2. Send payment to account number.
                  <br/>
                  3. Enter Transaction ID.
                  <br/>
                  4. Upload screenshot.
                </p>


              </div>
                            {/* TRANSACTION ID */}


              <label
                className="
                mt-6
                block
                font-semibold
                "
              >
                Payment Transaction ID
              </label>



              <input

                type="text"

                name="transactionId"

                placeholder="Enter Transaction ID after payment"

                value={form.transactionId}

                onChange={handleChange}

                className="
                mt-3
                w-full
                rounded-xl
                border
                p-4
                outline-none
                focus:border-[#C8A45D]
                "

              />



              {
                errors.transactionId &&

                <p
                  className="
                  mt-2
                  text-sm
                  text-red-500
                  "
                >

                  {errors.transactionId}

                </p>

              }





              {/* PAYMENT SCREENSHOT */}



              <div className="mt-8">


                <label
                  className="
                  mb-3
                  block
                  font-semibold
                  "
                >

                  Payment Screenshot

                </label>



                <ImageUpload

                  value={form.paymentProof}

                  onChange={(url)=>


                    setForm((prev)=>({

                      ...prev,

                      paymentProof:url

                    }))


                  }

                />




                {
                  errors.paymentProof &&


                  <p
                    className="
                    mt-2
                    text-sm
                    text-red-500
                    "
                  >

                    {errors.paymentProof}

                  </p>

                }




                <p
                  className="
                  mt-3
                  text-sm
                  text-gray-500
                  "
                >

                  Upload payment receipt after completing payment.

                </p>


              </div>







              {/* PAYMENT ACCOUNT DETAILS */}



              <div

                className="
                mt-6
                rounded-xl
                bg-[#faf9f7]
                p-5
                text-sm
                "

              >


                <p className="font-semibold">

                  Send Payment To:

                </p>





                {
                  form.paymentMethod === "JAZZCASH" &&

                  <p className="mt-3">

                    JazzCash:
                    {" "}
                    {settings.jazzcash || "Not Available"}

                  </p>

                }





                {
                  form.paymentMethod === "EASYPAISA" &&

                  <p className="mt-3">

                    Easypaisa:
                    {" "}
                    {settings.easypaisa || "Not Available"}

                  </p>

                }





                {
                  form.paymentMethod === "ASKARI_BANK" &&

                  <p className="mt-3">

                    Askari Bank:
                    {" "}
                    {settings.askariBank || "Not Available"}

                  </p>

                }



              </div>





            </div>





          </div>









          {/* RIGHT SIDE ORDER SUMMARY */}




          <div

            className="
            h-fit
            rounded-3xl
            bg-[#F8F6F2]
            p-8
            "

          >



            <h2

              className="
              text-2xl
              font-bold
              "

            >

              Order Summary

            </h2>






            <div

              className="
              mt-8
              space-y-5
              "

            >



              {

                cart.map((item)=>(



                  <div

                    key={item.id}

                    className="
                    flex
                    justify-between
                    "

                  >



                    <div>


                      <p className="font-semibold">

                        {item.name}

                      </p>



                      <p className="text-sm text-gray-500">

                        Qty: {item.quantity}

                      </p>


                    </div>




                    <p className="font-semibold">


                      PKR {(item.price * item.quantity)
                      .toLocaleString()}


                    </p>




                  </div>



                ))


              }



            </div>







            <div className="my-6 border-t"/>








            <div

              className="
              flex
              justify-between
              "

            >



              <span>

                Total

              </span>





              <span

                className="
                text-xl
                font-bold
                text-[#C8A45D]
                "

              >

                PKR {subtotal.toLocaleString()}


              </span>



            </div>









            <button


              onClick={handlePlaceOrder}


              disabled={loading}



              className="

              mt-8

              w-full

              rounded-full

              bg-black

              py-4

              font-semibold

              !text-white

              transition

              hover:bg-[#C8A45D]

              disabled:opacity-50

              "


            >



              {

                loading

                ?

                "Processing..."

                :

                "Place Order"

              }



            </button>







          </div>







        </div>





      </div>





    </main>


  );


}