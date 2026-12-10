"use client";
import { useSession, signOut } from "next-auth/react";
import { useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  X,
  User,
  House,
  Grid2x2,
  ShoppingBag,
  Tag,
  Phone,
  Gift,
} from "lucide-react";

type Props = {
  open: boolean;
  onClose: () => void;
};

const subscribeToMount = () => () => {};
const getClientMount = () => true;
const getServerMount = () => false;

export default function MobileDrawer({
  open,
  onClose,
}: Props) {
  const mounted = useSyncExternalStore(
    subscribeToMount,
    getClientMount,
    getServerMount,
  );
  const { data: session } = useSession();

  if (!mounted) return null;

  return createPortal(
    <div
      className={`fixed inset-0 z-[9999] ${open ? "pointer-events-auto" : "pointer-events-none"
        }`}
      aria-hidden={!open}
    >
      {/* Overlay */}

      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"
          }`}
      />

      {/* Drawer */}

      <aside
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        inert={!open}
        className={`
    absolute
    left-0
    top-0
    h-screen
    w-[340px]
    max-w-[90vw]
    overflow-y-auto
    bg-white
    shadow-[0_25px_80px_rgba(0,0,0,0.25)]
    transition-transform
    duration-500
    ease-[cubic-bezier(.22,1,.36,1)]
    ${open
            ? "translate-x-0"
            : "-translate-x-full"
          }
  `}
      >
        {/* Header */}

        {/* Luxury Header */}

        <div className="relative border-b border-[#E8E1D3] bg-gradient-to-b from-[#FBF9F5] to-white px-6 py-6">

          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={onClose}
            className="
      absolute
      right-5
      top-5
      flex
      h-10
      w-10
      items-center
      justify-center
      rounded-full
      border
      border-[#E8E1D3]
      bg-white
      text-gray-600
      transition-all
      duration-300
      hover:bg-[#C8A45D]
      hover:text-white
      hover:border-[#C8A45D]
    "
          >
            <X size={18} />
          </button>

          <p className="text-xs uppercase tracking-[0.35em] text-[#8c7950]">
            Gifts for every moment
          </p>

          <h2 className="mt-2 text-3xl font-bold tracking-wide text-gray-900">
            Royal Zahra
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-500">
            Thoughtful gift boxes, hampers and personal surprises, beautifully presented.
          </p>

        </div>

        {/* Links */}

        <nav className="flex flex-col py-4">

          <Link
            href="/"
            onClick={onClose}
            className="flex items-center gap-3 px-6 py-4 transition hover:bg-gray-100"
          >
            <House size={20} />
            Home
          </Link>

          <Link
            href="/shop"
            onClick={onClose}
            className="flex items-center gap-3 px-6 py-4 transition hover:bg-gray-100"
          >
            <ShoppingBag size={20} />
            Shop
          </Link>

          <Link
            href="/categories"
            onClick={onClose}
            className="flex items-center gap-3 px-6 py-4 transition hover:bg-gray-100"
          >
            <Grid2x2 size={20} />
            Categories
          </Link>

          <Link
            href="/shop?giftType=Customized%20Gifts"
            onClick={onClose}
            className="flex items-center gap-3 px-6 py-4 transition hover:bg-gray-100"
          >
            <Gift size={20} />
            Custom Gifts
          </Link>

          <Link
            href="/about"
            onClick={onClose}
            className="flex items-center gap-3 px-6 py-4 transition hover:bg-gray-100"
          >
            <Tag size={20} />
            About
          </Link>

          <Link
            href="/contact"
            onClick={onClose}
            className="flex items-center gap-3 px-6 py-4 transition hover:bg-gray-100"
          >
            <Phone size={20} />
            Contact
          </Link>

          <hr className="my-3" />

          {!session ? (
            <Link
              href="/login"
              onClick={onClose}
              className="mx-5 mt-3 flex items-center justify-center gap-2 rounded-xl bg-black px-5 py-3 hover:bg-gray-800"
            >
              <User
                size={18}
                color="#ffffff"
                strokeWidth={2.2}
              />

              <span
                style={{ color: "#ffffff" }}
                className="font-semibold"
              >
                Login
              </span>
            </Link>
          ) : (
            <div className="mx-5 mt-4">

              <div
                className="
    rounded-3xl
    border
    border-[#E8E1D3]
    bg-gradient-to-br
    from-[#FBF8F1]
    to-white
    p-5
  "
              >

                <div className="flex items-center gap-4">

                  {/* Avatar */}
                  <div
                    className="
        flex
        h-14
        w-14
        items-center
        justify-center
        rounded-full
        bg-[#C8A45D]
        text-xl
        font-bold
        text-white
      "
                  >
                    {session.user?.name
                      ?.charAt(0)
                      .toUpperCase()}
                  </div>


                  <div className="min-w-0">

                    <p className="text-xs uppercase tracking-widest text-[#C8A45D]">
                      Welcome Back
                    </p>


                    <p className="mt-1 truncate font-semibold text-gray-900">
                      {session.user?.name}
                    </p>


                    <p className="truncate text-sm text-gray-500">
                      {session.user?.email}
                    </p>

                  </div>


                </div>

                <Link
                  href="/account"
                  onClick={onClose}
                  className="
    mt-5
    flex
    items-center
    justify-between
    rounded-xl
    bg-black
    px-4
    py-3
    text-sm
    font-semibold
    !text-white
    transition
    hover:bg-[#C8A45D]
  "
                >
                  <span className="!text-white">
                    View My Account
                  </span>

                  <span className="!text-white">
                    →
                  </span>

                </Link>

              </div>

              <div className="mt-5 space-y-4">


                {/* Account Links */}

                <div className="
overflow-hidden
rounded-2xl
border
border-gray-200
bg-white
">


                  <Link
                    href="/account/profile"
                    onClick={onClose}
                    className="
flex
items-center
justify-between
px-5
py-4
text-sm
font-medium
transition
hover:bg-[#FBF8F1]
"
                  >

                    <span>
                      👤 My Profile
                    </span>

                    <span className="text-gray-400">
                      →
                    </span>

                  </Link>



                  <Link
                    href="/account/orders"
                    onClick={onClose}
                    className="
flex
items-center
justify-between
border-t
px-5
py-4
text-sm
font-medium
transition
hover:bg-[#FBF8F1]
"
                  >

                    <span>
                      📦 My Orders
                    </span>

                    <span className="text-gray-400">
                      →
                    </span>

                  </Link>



                  <Link
                    href="/account/addresses"
                    onClick={onClose}
                    className="
flex
items-center
justify-between
border-t
px-5
py-4
text-sm
font-medium
transition
hover:bg-[#FBF8F1]
"
                  >

                    <span>
                      📍 My Addresses
                    </span>

                    <span className="text-gray-400">
                      →
                    </span>

                  </Link>


                </div>



                {/* Help Section */}

                <div
                  className="
rounded-2xl
bg-[#FBF8F1]
p-5
"
                >

                  <p className="
text-xs
uppercase
tracking-widest
text-[#C8A45D]
">

                    Need Help?

                  </p>


                  <p className="
mt-2
text-sm
font-medium
text-gray-800
">

                    Contact our support team

                  </p>


                  <p className="
mt-1
text-xs
text-gray-500
">

                    support@royalzahra.com

                  </p>


                </div>



                {/* Logout */}

                <button
                  onClick={() => {
                    signOut();
                    onClose();
                  }}
                  className="
w-full
rounded-2xl
border
border-red-200
py-4
text-sm
font-semibold
text-red-600
transition
hover:bg-red-50
"
                >

                  Logout

                </button>


              </div>            </div>

          )}

        </nav>
      </aside>
    </div>,
    document.body
  );
}