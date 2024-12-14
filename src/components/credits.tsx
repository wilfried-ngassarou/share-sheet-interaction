import { ReactNode } from "react";

export function Credits() {
  return (
    <div className="absolute flex-col md:flex-row gap-y-1 px-4 md:px-0 flex gap-x-4 bottom-6">
      <span>
        Coded by <Link href="https://x.com/Wilfried_Ng23">Wilfried Ngassarou</Link>
      </span>
      <span>
        Desgined by <Link href="https://x.com/nitishkmrk">Nitish Khagwal</Link>
      </span>
    </div>
  )
}

function Link({ href, children }: { href: string, children: ReactNode }) {
  return (
    <a
      className="text-blue-600 underline underline-offset-2 font-medium"
      href={href} 
      target="_blank"
    >
      {children}
    </a>
  )
}