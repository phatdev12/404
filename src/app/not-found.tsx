import Link from 'next/link'
 
export default function NotFound() {
  return (
    <div className="flex justify-center items-center min-h-screen flex-col gap-4">
      <h2 className="text-5xl font-bold uppercase">Not Found</h2>
      <p>Could not find requested resource</p>
      <Link href="/" className="border rounded-2xl border-white p-4 py-2 hover:bg-white hover:text-black duration-200">Return Home</Link>
    </div>
  )
}