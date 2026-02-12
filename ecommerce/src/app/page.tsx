// pages/index.js

import Link from "next/link";
import Cards from "./components/cards";
import Carousel from "./components/carousel";
import Features from "./components/features";


export default function Home() {
  return (
    <div>
      <h1 className="text-center bg-gray-100 text-green-500 mt-10 text-4xl font-bold">
        Welcome to My eCommerce Website
      </h1>
      <Carousel/>
      <h1 className="text-center mt-10 text-4xl font-bold bg-gray-100 text-green-500">
other hot deals

      </h1>
<Cards/>

<Features/>
<Link href="/authentication">
<button>signup</button>

</Link>
    </div>
  );
}
