"use client";

import CreateProduct from "@/components/CreateProduct";
import { client } from "@/lib/graphql-client";
import { gql } from "@apollo/client";
// import { GET_PRODUCTS } from "@/lib/graphql/queries";
import { useQuery } from "@apollo/client/react";

const GET_PRODUCTS = gql`
  query {
    products {
      id
      title
      description
    }
  }
`;

export default  function Home() {
  // const data = await client.request(GET_PRODUCTS);
  const { data, loading, error } = useQuery(GET_PRODUCTS);

  if (loading) return <p>Loading…</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <>
      <div>
        <h1>Products from API</h1>
        <pre>{JSON.stringify(data.products, null, 2)}</pre>
      </div>
      <div>
        {/* {data.products.map((p: any) => (
        <div key={p.id}>
          <h2>{p.title}</h2>
          <p>{p.description}</p>
        </div>
      ))} */}

        <CreateProduct />
      </div>
    </>
  );
}
