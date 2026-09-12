"use client";

import { useState } from "react";
import { Lock, Eye, EyeOff } from "lucide-react";



function PasswordInput({
  placeholder,
  value,
  onChange,
  show,
  setShow,

}: {
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  show: boolean;
  setShow: React.Dispatch<React.SetStateAction<boolean>>;
}) {


  return (

    <div className="relative">


      <Lock
        size={20}
        className="
        absolute
        left-3
        top-3
        text-gray-400
        "
      />



      <input

        type={show ? "text" : "password"}

        placeholder={placeholder}

        value={value}

        onChange={onChange}

        autoComplete="new-password"

        className="
        w-full
        rounded-xl
        border
        py-3
        pl-10
        pr-12
        outline-none
        focus:border-[#C8A45D]
        "

      />



      <button

        type="button"

        onMouseDown={(e) => e.preventDefault()}

        onClick={() => setShow((prev) => !prev)}

        className="
        absolute
        right-3
        top-3
        text-gray-400
        "

      >

        {
          show
          ?
          <EyeOff size={20}/>
          :
          <Eye size={20}/>
        }


      </button>


    </div>

  );

}







export default function ChangePasswordPage() {


  const [form, setForm] = useState({

    currentPassword: "",

    newPassword: "",

    confirmPassword: "",

  });



  const [showCurrent, setShowCurrent] = useState(false);

  const [showNew, setShowNew] = useState(false);

  const [showConfirm, setShowConfirm] = useState(false);



  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);





  async function changePassword() {


    setMessage("");



    if (
      !form.currentPassword ||
      !form.newPassword ||
      !form.confirmPassword
    ) {

      setMessage("Please fill all fields");

      return;

    }




    if(form.newPassword !== form.confirmPassword){

      setMessage(
        "New passwords do not match"
      );

      return;

    }




    setLoading(true);



    try {


      const res = await fetch(
        "/api/profile/change-password",
        {

          method:"PATCH",

          headers:{
            "Content-Type":"application/json",
          },


          body:JSON.stringify({

            currentPassword:
            form.currentPassword,

            newPassword:
            form.newPassword,

          }),

        }
      );




      const data = await res.json();




      if(res.ok){


        setMessage(
          "Password changed successfully"
        );


        setForm({

          currentPassword:"",

          newPassword:"",

          confirmPassword:"",

        });



      }else{


        setMessage(
          data.error || "Something went wrong"
        );


      }





    }catch{


      setMessage(
        "Failed to change password"
      );


    }finally{


      setLoading(false);


    }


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


      <div
        className="
        mx-auto
        max-w-xl
        "
      >


        <h1
          className="
          text-4xl
          font-bold
          text-gray-900
          "
        >

          Change Password

        </h1>



        <p className="mt-3 text-gray-500">

          Keep your Royal Zahra account secure

        </p>





        <div
          className="
          mt-10
          rounded-3xl
          bg-white
          p-8
          shadow-sm
          space-y-5
          "
        >





          <PasswordInput

            placeholder="Current Password"

            value={form.currentPassword}

            onChange={(e)=>

              setForm({

                ...form,

                currentPassword:e.target.value,

              })

            }

            show={showCurrent}

            setShow={setShowCurrent}

          />







          <PasswordInput

            placeholder="New Password"

            value={form.newPassword}

            onChange={(e)=>

              setForm({

                ...form,

                newPassword:e.target.value,

              })

            }

            show={showNew}

            setShow={setShowNew}

          />







          <PasswordInput

            placeholder="Confirm New Password"

            value={form.confirmPassword}

            onChange={(e)=>

              setForm({

                ...form,

                confirmPassword:e.target.value,

              })

            }

            show={showConfirm}

            setShow={setShowConfirm}

          />







          <button

            onClick={changePassword}

            disabled={loading}

            className="
            w-full
            rounded-xl
            bg-black
            py-3
            font-semibold
            text-white
            transition
            hover:bg-[#C8A45D]
            disabled:opacity-50
            "

          >

            {
              loading
              ?
              "Updating..."
              :
              "Update Password"
            }


          </button>






          {
            message &&

            <p
              className="
              text-center
              text-sm
              text-gray-600
              "
            >

              {message}

            </p>

          }




        </div>


      </div>


    </main>

  );


}