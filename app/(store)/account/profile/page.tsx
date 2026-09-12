"use client";

import { useEffect, useState } from "react";
import { User, Mail, Phone, Save, Lock } from "lucide-react";
import Link from "next/link";

export default function ProfilePage() {

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [message, setMessage] = useState("");

  const [profile, setProfile] = useState({
    fullName: "",
    email: "",
    phone: "",
  });



  useEffect(() => {

    async function getProfile() {

      try {

        const res = await fetch("/api/profile");

        const data = await res.json();

        if (res.ok) {

          setProfile({
            fullName: data.fullName || "",
            email: data.email || "",
            phone: data.phone || "",
          });

        }

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);

      }

    }


    getProfile();

  }, []);



  async function updateProfile() {

    setSaving(true);
    setMessage("");

    try {

      const res = await fetch(
        "/api/profile",
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(profile),
        }
      );


      const data = await res.json();


      if (res.ok) {

        setMessage(
          "Profile updated successfully"
        );

      } else {

        setMessage(
          data.error || "Something went wrong"
        );

      }


    } catch (error) {

      setMessage(
        "Failed to update profile"
      );

    } finally {

      setSaving(false);

    }

  }




  if (loading) {

    return (
      <div className="pt-32 text-center">
        Loading profile...
      </div>
    );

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
        max-w-3xl
        "
      >


        <h1
          className="
          text-4xl
          font-bold
          text-gray-900
          "
        >
          My Profile
        </h1>


        <p className="mt-3 text-gray-500">
          Manage your Royal Zahra account information
        </p>



        {/* Personal Information */}

        <div
          className="
          mt-10
          rounded-3xl
          bg-white
          p-8
          shadow-sm
          "
        >


          <div className="flex items-center gap-3">

            <div
              className="
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-full
              bg-[#C8A45D]
              text-white
              "
            >
              <User size={24}/>
            </div>


            <h2
              className="
              text-2xl
              font-semibold
              "
            >
              Personal Information
            </h2>

          </div>




          <div className="mt-8 space-y-5">


            {/* Full Name */}

            <div>

              <label className="text-sm text-gray-500">
                Full Name
              </label>


              <div className="relative mt-2">

                <User
                  className="
                  absolute
                  left-3
                  top-3
                  text-gray-400
                  "
                  size={20}
                />


                <input
                  value={profile.fullName}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      fullName: e.target.value,
                    })
                  }
                  className="
                  w-full
                  rounded-xl
                  border
                  py-3
                  pl-10
                  outline-none
                  focus:border-[#C8A45D]
                  "
                />

              </div>

            </div>



            {/* Email */}

            <div>

              <label className="text-sm text-gray-500">
                Email Address
              </label>


              <div className="relative mt-2">

                <Mail
                  className="
                  absolute
                  left-3
                  top-3
                  text-gray-400
                  "
                  size={20}
                />


                <input
                  value={profile.email}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      email: e.target.value,
                    })
                  }
                  className="
                  w-full
                  rounded-xl
                  border
                  py-3
                  pl-10
                  outline-none
                  focus:border-[#C8A45D]
                  "
                />

              </div>

            </div>




            {/* Phone */}

            <div>

              <label className="text-sm text-gray-500">
                Phone Number
              </label>


              <div className="relative mt-2">

                <Phone
                  className="
                  absolute
                  left-3
                  top-3
                  text-gray-400
                  "
                  size={20}
                />


                <input
                  value={profile.phone}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      phone: e.target.value,
                    })
                  }
                  placeholder="+92 300 0000000"
                  className="
                  w-full
                  rounded-xl
                  border
                  py-3
                  pl-10
                  outline-none
                  focus:border-[#C8A45D]
                  "
                />

              </div>

            </div>


          </div>




          <button
            onClick={updateProfile}
            disabled={saving}
            className="
            mt-8
            flex
            w-full
            items-center
            justify-center
            gap-2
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

            <Save size={18}/>

            {
              saving
              ?
              "Saving..."
              :
              "Save Changes"
            }

          </button>




          {
            message &&
            <p
              className="
              mt-4
              text-center
              text-sm
              text-gray-600
              "
            >
              {message}
            </p>
          }


        </div>





        {/* Security Section */}


        <div
          className="
          mt-6
          rounded-3xl
          bg-white
          p-8
          shadow-sm
          "
        >


          <div className="flex items-center gap-3">


            <div
              className="
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-full
              bg-[#C8A45D]
              text-white
              "
            >
              <Lock size={24}/>
            </div>


            <h2
              className="
              text-2xl
              font-semibold
              "
            >
              Security
            </h2>


          </div>



          <p className="mt-4 text-gray-500">
            Keep your Royal Zahra account secure
          </p>



          <Link
            href="/account/profile/change-password"
            className="
            mt-6
            block
            rounded-xl
            bg-black
            py-3
            text-center
            font-semibold
            !text-white
            transition
            hover:bg-[#C8A45D]
            "
          >
            Change Password
          </Link>


        </div>



      </div>


    </main>

  );

}