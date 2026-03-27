import Link from "next/link"
import { Home, Search} from "lucide-react"

const NotFound = () => {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="flex flex-col items-center gap-6 text-center max-w-lg px-8 space-y-5">

        <div className="relative flex items-center justify-center">
          <span className="absolute text-[9rem] font-black text-gray-100">
            404
          </span>
          <h2 className="relative text-4xl font-black text-stone-900 leading-tight z-10">
            Oops! Page not found.
          </h2>
        </div>

        <p className="mt-5 text-sm text-stone-500 leading-relaxed max-w-sm">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable. Don&apos;t worry, our products are still here!
        </p>

        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 bg-blue-600 font-serrat text-white text-sm font-bold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors"
          >
            <Home size={15} />
            Back to Homepage
          </Link>
          <Link
            href="/products"
            className="flex items-center gap-2 border font-serrat border-gray-200 text-gray-700 text-sm font-bold px-6 py-3 rounded-xl hover:border-gray-400 transition-colors"
          >
            <Search size={15} />
            Browse Products
          </Link>
        </div>

        <p className="text-sm text-gray-400">
          Need help?{" "}
          <Link href="/support" className="text-blue-600 hover:underline font-medium">
            Contact Support
          </Link>
        </p>

      </div>
    </div>
  )
}

export default NotFound